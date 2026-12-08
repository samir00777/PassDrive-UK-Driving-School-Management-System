import { useState } from "react";
import { Menu, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS, SITE_INFO } from "@/data/content";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

interface NavbarProps {
  currentPath?: string;
}

export function Navbar({ currentPath = "/" }: NavbarProps) {
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Transparent over the dark Hero at scroll=0 on Home; solid racing green otherwise
  const isHomeTop = currentPath === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-300",
        isHomeTop
          ? "bg-transparent py-4"
          : "border-b border-gold/20 bg-racing-green/95 py-3 shadow-md backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="/"
          className="group flex items-center gap-2.5 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 bg-racing-green-dark text-gold transition-transform duration-200 group-hover:scale-105">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-heading text-xl font-semibold tracking-tight text-gold">
            {SITE_INFO.brandName}{" "}
            <span className="text-cream font-normal">{SITE_INFO.brandRegion}</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 hover:text-gold focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
                  isActive ? "text-gold" : "text-cream/90"
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="/book"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-racing-green-dark shadow-xs transition-all duration-200 hover:bg-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:inline-flex"
          >
            Get Started
          </a>

          {/* Mobile hamburger menu powered by shadcn Sheet */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="text-cream hover:bg-racing-green-light/40 hover:text-gold lg:hidden"
                />
              }
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l border-gold/25 bg-racing-green-dark text-cream"
            >
              <SheetHeader className="border-b border-gold/20 pb-4 text-left">
                <SheetTitle className="font-heading text-xl text-gold">
                  {SITE_INFO.brandName} {SITE_INFO.brandRegion}
                </SheetTitle>
                <p className="text-xs text-cream/70">{SITE_INFO.tagline}</p>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-4 py-4">
                {NAV_LINKS.map((link) => {
                  const isActive = currentPath === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                        isActive
                          ? "bg-racing-green text-gold"
                          : "text-cream/90 hover:bg-racing-green/60 hover:text-gold"
                      )}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <a
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-racing-green-dark transition-colors hover:bg-gold-light"
                >
                  Get Started
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
