import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { unsplashHome } from "@/data/media";
import { personalInfo } from "@/data/personal-info";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="container-shell relative flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="text-sm font-semibold tracking-[0.18em] text-primary-text">
            {siteConfig.monogram}
          </p>
          <p className="mt-3 text-2xl font-medium tracking-tight text-primary-text">
            {personalInfo.name}
          </p>
          <p className="mt-2 text-sm text-secondary-text">
            {personalInfo.title} · {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-secondary-text">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={personalInfo.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-accent"
          >
            WhatsApp
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="relative border-t border-border">
        <div className="container-shell flex flex-col gap-2 py-5 text-sm text-muted-text sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {personalInfo.name}. All rights reserved.
          </p>
          <p>
            Built with Next.js, React, and Tailwind CSS. Photography from{" "}
            <a
              href={unsplashHome}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border underline-offset-2 hover:text-accent"
            >
              Unsplash
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
