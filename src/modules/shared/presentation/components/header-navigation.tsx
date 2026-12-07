"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Hotels", href: "/hotels" },
  { label: "Rooms", href: "/rooms" },
  { label: "Contact", href: "/contact" },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNavigation() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop navigation */}
      <nav
        aria-label="Main navigation"
        className="hidden items-center gap-9 md:flex"
      >
        {navigationItems.map((item) => {
          const active = isActiveRoute(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative py-2 text-sm font-medium transition-colors ${
                active
                  ? "text-foreground after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile navigation */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="border-border bg-card text-foreground hover:bg-secondary"
              ></Button>
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[300px] border-border bg-background"
          >
            <SheetHeader className="text-left">
              <SheetTitle className="text-xl font-semibold tracking-tight">
                HoteLei
              </SheetTitle>
              <SheetDescription>
                Discover a more thoughtful way to stay.
              </SheetDescription>
            </SheetHeader>

            <nav
              aria-label="Mobile navigation"
              className="mt-8 flex flex-col gap-2"
            >
              {navigationItems.map((item) => {
                const active = isActiveRoute(pathname, item.href);

                return (
                  <SheetClose key={item.href}
                  render={
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  }>
                  </SheetClose>
                );
              })}
            </nav>

            <div className="mt-8 border-t border-border pt-6">
              <SheetClose
              render={
                <Button asChild className="w-full">
                  <Link href="/login">Sign in</Link>
                </Button>
              }>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
