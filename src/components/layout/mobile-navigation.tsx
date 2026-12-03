"use client";

import { Download, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeCustomizer } from "@/components/layout/theme-customizer";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileNavigation({
  open,
  onClose,
  activeSection,
}: MobileNavigationProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-40 bg-background transition-opacity duration-300 md:hidden",
        open
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="flex h-full flex-col px-5 pb-8 pt-6">
        <div className="mb-10 flex items-center justify-between border-b border-border pb-5">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary-text">
            {siteConfig.monogram}
          </p>
          <div className="flex items-center gap-2">
            <ThemeCustomizer />
            <button
              type="button"
              onClick={onClose}
              className="inline-flex size-10 items-center justify-center border border-border bg-surface text-secondary-text"
              aria-label="Close menu"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col">
          {siteConfig.navigation.map((item, index) => {
            const sectionId = item.href.replace("/#", "");
            const active = activeSection === sectionId;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-baseline justify-between border-b border-border py-4 text-2xl font-medium tracking-[-0.03em] transition-colors",
                  active
                    ? "text-accent"
                    : "text-primary-text hover:text-accent",
                )}
              >
                <span>{item.label}</span>
                <span className="text-xs tracking-[0.14em] text-muted-text">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            );
          })}
        </nav>

        <Button
          href={siteConfig.resumePath}
          variant="primary"
          size="lg"
          className="mt-6 w-full"
          download
        >
          <Download className="size-4" aria-hidden="true" />
          Download Resume
        </Button>
      </div>
    </div>
  );
}
