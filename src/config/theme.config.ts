export type ThemeMode = "light" | "dark" | "system";

export type AccentPalette =
  | "terracotta"
  | "olive"
  | "slate"
  | "copper"
  | "forest"
  | "ink"
  | "clay";

export interface ColorTokens {
  background: string;
  foreground: string;
  surface: string;
  secondarySurface: string;
  primaryText: string;
  secondaryText: string;
  mutedText: string;
  border: string;
  accent: string;
  accentHover: string;
  focusRing: string;
  success: string;
  warning: string;
  danger: string;
}

export interface AccentVariant {
  light: {
    accent: string;
    accentHover: string;
    focusRing: string;
  };
  dark: {
    accent: string;
    accentHover: string;
    focusRing: string;
  };
}

export const themeModes: ThemeMode[] = ["light", "dark", "system"];

export const defaultThemeMode: ThemeMode = "light";
export const defaultAccent: AccentPalette = "terracotta";

export const lightPalette: ColorTokens = {
  background: "#F7F6F2",
  foreground: "#191919",
  surface: "#FFFFFF",
  secondarySurface: "#EFEDE6",
  primaryText: "#191919",
  secondaryText: "#686868",
  mutedText: "#92918C",
  border: "#DFDED7",
  accent: "#C65D3A",
  accentHover: "#A8492E",
  focusRing: "#C65D3A",
  success: "#3F7D4E",
  warning: "#B7791F",
  danger: "#B42318",
};

export const darkPalette: ColorTokens = {
  background: "#171816",
  foreground: "#F2F0E9",
  surface: "#22231F",
  secondarySurface: "#2C2E28",
  primaryText: "#F2F0E9",
  secondaryText: "#B6B5AC",
  mutedText: "#88877F",
  border: "#383A34",
  accent: "#E28A69",
  accentHover: "#F0A184",
  focusRing: "#E28A69",
  success: "#6FA67C",
  warning: "#D4A017",
  danger: "#F97066",
};

export const accentPalettes: Record<AccentPalette, AccentVariant> = {
  terracotta: {
    light: {
      accent: "#C65D3A",
      accentHover: "#A8492E",
      focusRing: "#C65D3A",
    },
    dark: {
      accent: "#E28A69",
      accentHover: "#F0A184",
      focusRing: "#E28A69",
    },
  },
  olive: {
    light: {
      accent: "#6B705C",
      accentHover: "#565B49",
      focusRing: "#6B705C",
    },
    dark: {
      accent: "#A3A88F",
      accentHover: "#BFC3AD",
      focusRing: "#A3A88F",
    },
  },
  slate: {
    light: {
      accent: "#4A5560",
      accentHover: "#364049",
      focusRing: "#4A5560",
    },
    dark: {
      accent: "#A7B0B8",
      accentHover: "#C2C9CF",
      focusRing: "#A7B0B8",
    },
  },
  copper: {
    light: {
      accent: "#A65D3B",
      accentHover: "#8A4B2F",
      focusRing: "#A65D3B",
    },
    dark: {
      accent: "#D1A07A",
      accentHover: "#E7C19B",
      focusRing: "#D1A07A",
    },
  },
  forest: {
    light: {
      accent: "#3F6B54",
      accentHover: "#315543",
      focusRing: "#3F6B54",
    },
    dark: {
      accent: "#7FA992",
      accentHover: "#A0C0AF",
      focusRing: "#7FA992",
    },
  },
  ink: {
    light: {
      accent: "#2F3438",
      accentHover: "#1D2124",
      focusRing: "#2F3438",
    },
    dark: {
      accent: "#D7D3C8",
      accentHover: "#EDE9DF",
      focusRing: "#D7D3C8",
    },
  },
  clay: {
    light: {
      accent: "#9C6B53",
      accentHover: "#825641",
      focusRing: "#9C6B53",
    },
    dark: {
      accent: "#C8977C",
      accentHover: "#DDB59C",
      focusRing: "#C8977C",
    },
  },
};

export const accentLabels: Record<AccentPalette, string> = {
  terracotta: "Terracotta",
  olive: "Olive",
  slate: "Slate",
  copper: "Copper",
  forest: "Forest",
  ink: "Ink",
  clay: "Clay",
};

export const themeStorageKeys = {
  mode: "portfolio-theme-mode",
  accent: "portfolio-accent",
} as const;
