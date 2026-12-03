"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

const toneStyles: Record<
  Project["visualTone"],
  { frame: string; glow: string; accent: string; chip: string }
> = {
  navy: {
    frame: "from-[#0B1224] via-[#12233F] to-[#1D4ED8]",
    glow: "bg-sky-400/30",
    accent: "bg-sky-300",
    chip: "text-sky-200",
  },
  teal: {
    frame: "from-[#042F2E] via-[#0F766E] to-[#14B8A6]",
    glow: "bg-teal-300/25",
    accent: "bg-teal-200",
    chip: "text-teal-100",
  },
  slate: {
    frame: "from-[#0F172A] via-[#1E293B] to-[#475569]",
    glow: "bg-slate-300/20",
    accent: "bg-slate-200",
    chip: "text-slate-100",
  },
  ember: {
    frame: "from-[#1C0F0A] via-[#9A3412] to-[#F97316]",
    glow: "bg-orange-300/25",
    accent: "bg-orange-200",
    chip: "text-orange-100",
  },
  forest: {
    frame: "from-[#052E1C] via-[#166534] to-[#22C55E]",
    glow: "bg-emerald-300/25",
    accent: "bg-emerald-200",
    chip: "text-emerald-100",
  },
  midnight: {
    frame: "from-[#020617] via-[#312E81] to-[#6366F1]",
    glow: "bg-indigo-300/25",
    accent: "bg-indigo-200",
    chip: "text-indigo-100",
  },
  sand: {
    frame: "from-[#1C1917] via-[#92400E] to-[#F59E0B]",
    glow: "bg-amber-300/20",
    accent: "bg-amber-200",
    chip: "text-amber-100",
  },
};

interface ProjectVisualProps {
  project: Project;
  className?: string;
  compact?: boolean;
}

function BrowserChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2">
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
      </div>
      <div className="min-w-0 flex-1 truncate rounded-full bg-white/10 px-3 py-1 text-[0.65rem] text-white/60">
        {title.toLowerCase().replace(/\s+/g, "-")}.app / dashboard
      </div>
    </div>
  );
}

function DeviceFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.4rem] border border-white/15 bg-black/30 shadow-2xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

function MapPanel() {
  return (
    <div className="relative h-full overflow-hidden rounded-lg border border-white/10 bg-white/5">
      <div className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute left-[20%] top-[30%] size-16 rounded-full border border-sky-300/50 bg-sky-400/10" />
      <div className="absolute left-[48%] top-[42%] size-3 rounded-full bg-sky-300 shadow-[0_0_16px_rgba(125,211,252,0.8)]" />
      <div className="absolute bottom-3 left-3 right-3 rounded-md border border-white/10 bg-black/30 p-2 text-[0.65rem] text-white/70">
        Geofence · Active devices · 128
      </div>
    </div>
  );
}

function WalletPanel() {
  return (
    <div className="grid h-full gap-2">
      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/15 to-white/5 p-3">
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-white/50">
          Wallet balance
        </p>
        <p className="mt-2 text-2xl font-semibold text-white">PKR 24,580</p>
        <div className="mt-3 flex gap-2">
          {["Send", "Pay", "Top up"].map((action) => (
            <span
              key={action}
              className="rounded-full bg-white/10 px-2.5 py-1 text-[0.65rem] text-white/80"
            >
              {action}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {["Raast", "CNIC", "Bank", "History"].map((item) => (
          <div
            key={item}
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-xs text-white/75"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function MobilePanel() {
  return (
    <div className="mx-auto flex h-full w-[58%] flex-col rounded-[1.5rem] border border-white/15 bg-black/35 p-2 shadow-xl">
      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/20" />
      <div className="flex-1 space-y-2 rounded-[1.1rem] bg-white/5 p-3">
        <div className="h-2 w-16 rounded-full bg-white/30" />
        <div className="h-8 rounded-lg bg-white/10" />
        <div className="grid grid-cols-2 gap-2">
          <div className="h-14 rounded-lg bg-white/10" />
          <div className="h-14 rounded-lg bg-white/10" />
        </div>
        <div className="h-20 rounded-lg bg-white/10" />
        <div className="space-y-1.5">
          <div className="h-2 rounded-full bg-white/20" />
          <div className="h-2 w-[80%] rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  );
}

function CampaignPanel() {
  return (
    <div className="grid h-full grid-cols-[0.9fr_1.1fr] gap-2">
      <div className="space-y-2 rounded-lg border border-white/10 bg-white/5 p-2">
        {["Campaigns", "Templates", "Phonebook", "Reports"].map((item, i) => (
          <div
            key={item}
            className={cn(
              "rounded-md px-2 py-2 text-[0.7rem]",
              i === 0 ? "bg-white/15 text-white" : "text-white/55",
            )}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-white/70">Delivery rate</span>
          <span className="text-sm font-semibold text-white">98.2%</span>
        </div>
        <div className="flex h-24 items-end gap-1.5">
          {[40, 62, 48, 78, 55, 88, 70].map((h) => (
            <div
              key={h}
              className="flex-1 rounded-t-sm bg-emerald-300/50"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function OpsPanel() {
  return (
    <div className="grid h-full gap-2">
      <div className="grid grid-cols-3 gap-2">
        {["Collections", "Routes", "Orders"].map((item) => (
          <div
            key={item}
            className="rounded-lg border border-white/10 bg-white/5 p-2"
          >
            <div className="h-1.5 w-8 rounded-full bg-white/30" />
            <div className="mt-2 h-4 w-10 rounded-full bg-white/45" />
            <p className="mt-2 text-[0.65rem] text-white/55">{item}</p>
          </div>
        ))}
      </div>
      <div className="relative flex-1 overflow-hidden rounded-lg border border-white/10 bg-white/5">
        <div className="absolute inset-3 rounded-md border border-dashed border-white/15" />
        <div className="absolute left-[30%] top-[40%] size-3 rounded-full bg-indigo-300" />
        <div className="absolute left-[58%] top-[55%] size-3 rounded-full bg-indigo-200/80" />
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path
            d="M70 90 C 120 70, 160 130, 220 110"
            fill="none"
            stroke="rgba(165,180,252,0.55)"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}

function FintechPanel() {
  return (
    <div className="grid h-full grid-cols-2 gap-2">
      <div className="space-y-2">
        {["Transfer", "Fatourati", "Airtime", "Merchant"].map((item, i) => (
          <div
            key={item}
            className={cn(
              "rounded-lg border border-white/10 px-3 py-2.5 text-xs",
              i === 0 ? "bg-white/15 text-white" : "bg-white/5 text-white/65",
            )}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <p className="text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
          Approvals
        </p>
        <div className="mt-3 space-y-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-amber-300" />
              <div className="h-2 flex-1 rounded-full bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DefaultPanel({ compact }: { compact?: boolean }) {
  return (
    <div className="grid h-full grid-cols-12 gap-2">
      <div className="col-span-3 hidden space-y-2 rounded-md border border-white/10 bg-white/5 p-2 sm:block">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-2 rounded-full bg-white/15"
            style={{ width: `${70 - index * 8}%` }}
          />
        ))}
      </div>
      <div className="col-span-12 grid grid-rows-[auto_1fr] gap-2 sm:col-span-9">
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="rounded-md border border-white/10 bg-white/5 p-2"
            >
              <div className="h-1.5 w-8 rounded-full bg-white/25" />
              <div className="mt-2 h-3 w-12 rounded-full bg-white/40" />
            </div>
          ))}
        </div>
        <div className="rounded-md border border-white/10 bg-white/5 p-2">
          <div className="flex h-full items-end gap-1">
            {[42, 68, 54, 78, 46, 62].slice(0, compact ? 4 : 6).map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-sm bg-white/25"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function getScene(project: Project, compact?: boolean) {
  switch (project.slug) {
    case "mdm-control-center":
      return <MapPanel />;
    case "ptcl-ufone-upaisa":
    case "maroc-telecom-wallet":
      return project.slug === "maroc-telecom-wallet" ? (
        <FintechPanel />
      ) : (
        <WalletPanel />
      );
    case "lyca-mobile-self-care":
      return <MobilePanel />;
    case "bsms-bulk-sms":
      return <CampaignPanel />;
    case "ericsson-connected-recycling":
      return <OpsPanel />;
    case "telenor-mfs-portals":
      return <DefaultPanel compact={compact} />;
    default:
      return <DefaultPanel compact={compact} />;
  }
}

export function ProjectVisual({
  project,
  className,
  compact = false,
}: ProjectVisualProps) {
  const tone = toneStyles[project.visualTone];
  const reduceMotion = useReducedMotion();
  const isMobile = project.slug === "lyca-mobile-self-care";

  return (
    <motion.div
      className={cn(
        "group/visual relative overflow-hidden rounded-[var(--radius-md)] border border-border bg-gradient-to-br text-white",
        tone.frame,
        compact ? "aspect-[16/11]" : "aspect-[16/10]",
        className,
      )}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.3 }}
      role="img"
      aria-label={`Illustrative interface preview for ${project.title}`}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 size-40 rounded-full blur-3xl opacity-40",
          tone.glow,
        )}
      />

      <div className="absolute inset-0 p-3 sm:p-4">
        <DeviceFrame className="flex h-full flex-col bg-black/30">
          <BrowserChrome title={project.title} />
          <div className="grid flex-1 grid-cols-[1.05fr_0.95fr] gap-3 p-3">
            <div className="flex min-h-0 flex-col">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <p className={cn("text-[0.65rem] uppercase tracking-[0.16em]", tone.chip)}>
                    {project.category}
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm font-medium text-white/90">
                    {project.title}
                  </p>
                </div>
                <span className={cn("size-2.5 rounded-full", tone.accent)} />
              </div>
              <div
                className={cn(
                  "min-h-0 flex-1",
                  isMobile && "flex items-stretch justify-center",
                )}
              >
                {getScene(project, compact)}
              </div>
            </div>

            <div className="hidden min-h-0 flex-col gap-2 sm:flex">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
                  Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/10 px-2 py-1 text-[0.65rem] text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-1 rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
                  Focus
                </p>
                <ul className="mt-3 space-y-2">
                  {project.contributions.slice(0, compact ? 3 : 4).map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-[0.7rem] leading-snug text-white/70"
                    >
                      <span className={cn("mt-1 size-1.5 shrink-0 rounded-full", tone.accent)} />
                      <span className="line-clamp-2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <p className="border-t border-white/10 px-3 py-2 text-[0.65rem] text-white/45">
            Illustrative interface concept · not a production screenshot
          </p>
        </DeviceFrame>
      </div>
    </motion.div>
  );
}
