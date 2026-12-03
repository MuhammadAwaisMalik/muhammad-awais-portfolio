"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { MediaFrame } from "@/components/ui/media-frame";
import {
  GitHubIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { siteConfig } from "@/config/site.config";
import { media } from "@/data/media";
import { personalInfo } from "@/data/personal-info";
import { easeOutExpo } from "@/lib/motion";

type ContactIcon = ComponentType<SVGProps<SVGSVGElement>>;

const contactItems: Array<{
  label: string;
  value: string;
  href: string;
  icon: ContactIcon;
}> = [
  {
    label: "WhatsApp",
    value: personalInfo.phone,
    href: personalInfo.whatsapp,
    icon: WhatsAppIcon,
  },
  {
    label: "Email",
    value: personalInfo.email,
    href: personalInfo.emailHref,
    icon: Mail,
  },
  {
    label: "Phone",
    value: personalInfo.phone,
    href: personalInfo.phoneHref,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/muhammadawaismalik",
    href: personalInfo.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    value: "github.com/MuhammadAwaisMalik",
    href: personalInfo.github,
    icon: GitHubIcon,
  },
];

export function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" className="section-shell relative border-t border-border">
      <div className="container-shell relative">
        <Reveal>
          <div className="overflow-hidden border border-border bg-surface">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="border-b border-border lg:border-b-0 lg:border-r">
                <div className="relative h-40 overflow-hidden sm:h-48">
                  <MediaFrame
                    image={media.accentArchitecture}
                    className="absolute inset-0 rounded-none"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    overlay="strong"
                    showCredit={false}
                  />
                </div>
                <div className="p-8 sm:p-10 lg:p-12">
                  <p className="eyebrow">Contact</p>
                  <h2 className="display-title mt-4 max-w-[14ch] text-4xl text-primary-text sm:text-5xl md:text-[3.4rem]">
                    {siteConfig.contactHeadline}
                  </h2>
                  <p className="editorial-serif mt-6 max-w-xl text-xl text-secondary-text">
                    I&apos;m always interested in connecting with engineers,
                    teams, and organizations working on meaningful digital
                    products.
                  </p>
                  <p className="mt-6 text-sm text-muted-text">
                    Currently based in {personalInfo.location}.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <MagneticButton href={personalInfo.whatsapp}>
                      Chat on WhatsApp
                      <ArrowUpRight className="size-4" />
                    </MagneticButton>
                    <MagneticButton
                      href={personalInfo.emailHref}
                      variant="outline"
                    >
                      Email me
                    </MagneticButton>
                  </div>
                </div>
              </div>

              <div className="grid gap-0">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;
                  const external = item.href.startsWith("http");

                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 border-b border-border px-6 py-5 last:border-b-0 transition-colors hover:bg-background"
                      initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.08 + index * 0.05,
                        duration: 0.45,
                        ease: easeOutExpo,
                      }}
                    >
                      <span className="inline-flex size-10 items-center justify-center border border-border bg-background text-accent">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.68rem] uppercase tracking-[0.14em] text-muted-text">
                          {item.label}
                        </span>
                        <span className="mt-1 block truncate text-sm font-medium tracking-[-0.01em] text-primary-text transition-colors group-hover:text-accent">
                          {item.value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
