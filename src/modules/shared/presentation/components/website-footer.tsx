import { cacheLife } from "next/cache";

async function getCurrentYear() {
    'use cache'
    cacheLife('max')
    return new Date().getFullYear()
}

export async function WebsiteFooter() {
  return (
    <footer className="border-t bg-background/95 text-forebackground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-xl font-semibold tracking-tight transition-colors hover:color-accent">HoteLei</h2>
            <p className="mt-3 text-sm text-foreground/80">
              A comfortable stay, thoughtfully designed.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li className="transition-colors hover:text-accent cursor-pointer">Hotels</li>
              <li className="transition-colors hover:text-accent cursor-pointer">Rooms</li>
              <li className="transition-colors hover:text-accent cursor-pointer">Services</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <p className="mt-3 text-sm text-foreground/80">
              Contact us for information and assistance.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border/70 pt-4 text-sm text-foreground/80">
          © {await getCurrentYear()} HoteLei. All rights reserved.
        </div>
      </div>
    </footer>
  );
}