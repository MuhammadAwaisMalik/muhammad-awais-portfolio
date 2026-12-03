import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Newsreader } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { siteConfig } from "@/config/site.config";
import { defaultAccent, defaultThemeMode } from "@/config/theme.config";
import { personalInfo } from "@/data/personal-info";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const serifFont = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${personalInfo.name} | ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: siteConfig.description,
  applicationName: `${personalInfo.name} Portfolio`,
  authors: [{ name: personalInfo.name, url: siteConfig.url }],
  creator: personalInfo.name,
  keywords: [
    "Frontend Software Engineer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Muhammad Awais",
    "Enterprise Frontend",
    "Telecom",
    "Fintech",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: siteConfig.description,
    siteName: personalInfo.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${personalInfo.name} — ${personalInfo.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.title}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#171816" },
  ],
  colorScheme: "light dark",
};

const themeInitScript = `
(() => {
  try {
    const modeKey = ${JSON.stringify("portfolio-theme-mode")};
    const accentKey = ${JSON.stringify("portfolio-accent")};
    const storedMode = localStorage.getItem(modeKey) || ${JSON.stringify(defaultThemeMode)};
    let storedAccent = localStorage.getItem(accentKey) || ${JSON.stringify(defaultAccent)};
    const validAccents = ${JSON.stringify([
      "terracotta",
      "olive",
      "slate",
      "copper",
      "forest",
      "ink",
      "clay",
    ])};
    if (!validAccents.includes(storedAccent)) {
      storedAccent = ${JSON.stringify(defaultAccent)};
      localStorage.setItem(accentKey, storedAccent);
    }
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = storedMode === "dark" || (storedMode === "system" && systemDark);
    root.classList.toggle("dark", isDark);
    root.setAttribute("data-accent", storedAccent);
  } catch (_) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${serifFont.variable}`}
      suppressHydrationWarning
      data-accent={defaultAccent}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-primary-text antialiased">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
