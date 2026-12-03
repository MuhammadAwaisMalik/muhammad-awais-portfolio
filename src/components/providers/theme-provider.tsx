"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import {
  accentPalettes,
  defaultAccent,
  defaultThemeMode,
  themeStorageKeys,
  type AccentPalette,
  type ThemeMode,
} from "@/config/theme.config";

interface AccentContextValue {
  accent: AccentPalette;
  setAccent: (accent: AccentPalette) => void;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const AccentContext = createContext<AccentContextValue | null>(null);

function AccentProvider({ children }: { children: ReactNode }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [accent, setAccentState] = useState<AccentPalette>(defaultAccent);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedAccent = window.localStorage.getItem(
      themeStorageKeys.accent,
    ) as AccentPalette | null;

    if (storedAccent && storedAccent in accentPalettes) {
      setAccentState(storedAccent);
      document.documentElement.setAttribute("data-accent", storedAccent);
    } else {
      window.localStorage.setItem(themeStorageKeys.accent, defaultAccent);
      document.documentElement.setAttribute("data-accent", defaultAccent);
    }

    setMounted(true);
  }, []);

  const setAccent = useCallback((nextAccent: AccentPalette) => {
    setAccentState(nextAccent);
    document.documentElement.setAttribute("data-accent", nextAccent);
    window.localStorage.setItem(themeStorageKeys.accent, nextAccent);
  }, []);

  const setThemeMode = useCallback(
    (mode: ThemeMode) => {
      setTheme(mode);
    },
    [setTheme],
  );

  const value = useMemo<AccentContextValue>(
    () => ({
      accent,
      setAccent,
      themeMode: (theme as ThemeMode) || defaultThemeMode,
      setThemeMode,
    }),
    [accent, setAccent, setThemeMode, theme],
  );

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent, mounted, resolvedTheme]);

  return (
    <AccentContext.Provider value={value}>{children}</AccentContext.Provider>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultThemeMode}
      enableSystem
      disableTransitionOnChange
      storageKey={themeStorageKeys.mode}
    >
      <AccentProvider>{children}</AccentProvider>
    </NextThemesProvider>
  );
}

export function useAccentTheme() {
  const context = useContext(AccentContext);

  if (!context) {
    throw new Error("useAccentTheme must be used within ThemeProvider");
  }

  return context;
}
