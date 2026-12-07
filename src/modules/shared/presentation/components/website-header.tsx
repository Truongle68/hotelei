import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { HeaderNavigation } from "./header-navigation";
import { Suspense } from "react";

export function WebsiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          HoteLei<span className="text-accent">.</span>
        </Link>

        {/* Navigation */}
        <Suspense fallback={<div className="hidden md:block" />}>
          <HeaderNavigation />
        </Suspense>

        {/* Desktop action */}
        <div className="hidden md:block">
          <Button asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
