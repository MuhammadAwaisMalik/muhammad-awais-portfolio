"use client";

import { Download, Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ThemeCustomizer } from "@/components/layout/theme-customizer";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const activeSection = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled || mobileOpen
            ? "border-border bg-background"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-shell flex h-[var(--header-height)] items-center justify-between gap-6">
          <Link
            href="/#home"
            className="group inline-flex items-center gap-3"
            aria-label={`${siteConfig.name} home`}
          >
            <span className="inline-flex size-8 items-center justify-center border border-border bg-surface text-[0.7rem] font-semibold tracking-[0.18em] text-primary-text transition-colors group-hover:border-accent group-hover:text-accent">
              {siteConfig.monogram}
            </span>
            <span className="hidden text-sm font-medium tracking-[-0.01em] text-primary-text sm:inline">
              {siteConfig.name}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {siteConfig.navigation.map((item) => {
              const sectionId = item.href.replace("/#", "");
              const active = activeSection === sectionId;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative pb-1 text-[0.84rem] tracking-[-0.01em] transition-colors",
                    active
                      ? "text-primary-text"
                      : "text-secondary-text hover:text-primary-text",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ThemeCustomizer />
            </div>
            <Button
              href={siteConfig.resumePath}
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              download
            >
              <Download className="size-3.5" aria-hidden="true" />
              Resume
            </Button>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center border border-border bg-surface text-secondary-text md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
