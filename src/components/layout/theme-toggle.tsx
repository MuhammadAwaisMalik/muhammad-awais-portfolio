"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useAccentTheme } from "@/components/providers/theme-provider";
import type { ThemeMode } from "@/config/theme.config";
import { cn } from "@/lib/utils";

const modes: Array<{ value: ThemeMode; label: string; icon: typeof Sun }> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { themeMode, setThemeMode } = useAccentTheme();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-[var(--radius-sm)] border border-border bg-surface p-1",
        compact && "w-full justify-between",
      )}
      role="group"
      aria-label="Color mode"
    >
      {modes.map(({ value, label, icon: Icon }) => {
        const active = themeMode === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => setThemeMode(value)}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-[calc(var(--radius-sm)-2px)] px-2.5 py-1.5 text-xs font-medium transition-colors",
              compact && "flex-1",
              active
                ? "bg-secondary-surface text-primary-text"
                : "text-secondary-text hover:text-primary-text",
            )}
            aria-pressed={active}
            aria-label={`${label} mode`}
            title={label}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {compact ? <span>{label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
