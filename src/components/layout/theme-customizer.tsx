"use client";

import { Palette, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useAccentTheme } from "@/components/providers/theme-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  accentLabels,
  accentPalettes,
  type AccentPalette,
} from "@/config/theme.config";
import { cn } from "@/lib/utils";

const accents = Object.keys(accentPalettes) as AccentPalette[];

export function ThemeCustomizer() {
  const { accent, setAccent } = useAccentTheme();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="relative" ref={panelRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={cn(
          "inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-secondary-text transition-colors hover:text-primary-text",
          open && "border-accent text-accent",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open theme customizer"
      >
        <Palette className="size-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          id={panelId}
          className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(20rem,calc(100vw-2rem))] rounded-[var(--radius-md)] border border-border bg-background p-4 shadow-[var(--shadow-md)]"
          role="dialog"
          aria-label="Theme customization"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-primary-text">
                Appearance
              </p>
              <p className="mt-1 text-xs text-secondary-text">
                Mode and accent persist locally.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-8 items-center justify-center rounded-[var(--radius-sm)] text-secondary-text hover:bg-secondary-surface hover:text-primary-text"
              aria-label="Close theme customizer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-text">
                Mode
              </p>
              <ThemeToggle compact />
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-text">
                Accent
              </p>
              <div className="grid grid-cols-7 gap-2">
                {accents.map((value) => {
                  const preview = accentPalettes[value].light.accent;
                  const active = accent === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setAccent(value)}
                      className={cn(
                        "size-7 border transition-transform hover:scale-105",
                        active
                          ? "border-primary-text ring-1 ring-accent ring-offset-2 ring-offset-background"
                          : "border-border",
                      )}
                      style={{ backgroundColor: preview }}
                      aria-label={`${accentLabels[value]} accent`}
                      aria-pressed={active}
                      title={accentLabels[value]}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
