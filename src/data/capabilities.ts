import type { ApproachStep, CapabilityItem } from "@/types";

export const capabilities: CapabilityItem[] = [
  {
    id: "architecture",
    title: "Enterprise Frontend Architecture",
    description:
      "Structuring scalable React and Next.js applications for complex business domains.",
  },
  {
    id: "components",
    title: "Reusable Component Systems",
    description:
      "Building maintainable UI libraries and shared patterns across product surfaces.",
  },
  {
    id: "auth",
    title: "Authentication & Authorization",
    description:
      "Implementing secure login flows, session handling, and protected application routes.",
  },
  {
    id: "rbac",
    title: "Role-Based Access Control",
    description:
      "Delivering permission-aware navigation and action controls for multi-role platforms.",
  },
  {
    id: "api",
    title: "REST API Integration",
    description:
      "Connecting frontend workflows to backend services with reliable data handling.",
  },
  {
    id: "ssr",
    title: "Server-Side Rendering",
    description:
      "Using Next.js rendering strategies to improve performance and SEO where needed.",
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Applying code splitting, lazy loading, and rendering improvements for faster UX.",
  },
  {
    id: "i18n",
    title: "Multilingual Applications",
    description:
      "Supporting localized content, routing, and region-specific product experiences.",
  },
  {
    id: "rtl",
    title: "Arabic RTL Interfaces",
    description:
      "Implementing right-to-left layouts and bilingual UI patterns for Arabic markets.",
  },
  {
    id: "testing",
    title: "Testing & Debugging",
    description:
      "Writing unit tests and diagnosing UI issues with Jest and React Testing Library.",
  },
  {
    id: "workflows",
    title: "Complex Administrative Workflows",
    description:
      "Translating multi-step operational processes into clear, usable frontend interfaces.",
  },
];

export const developmentApproach: ApproachStep[] = [
  {
    id: "requirements",
    title: "Understand business requirements",
    description:
      "Clarify product goals, user roles, and workflow constraints before implementation.",
  },
  {
    id: "architecture",
    title: "Design maintainable frontend architecture",
    description:
      "Define structure, state boundaries, and reusable patterns that scale with the product.",
  },
  {
    id: "components",
    title: "Build reusable components",
    description:
      "Create consistent UI primitives and domain components that reduce duplication.",
  },
  {
    id: "apis",
    title: "Integrate backend APIs",
    description:
      "Connect interfaces to services with clear loading, error, and empty states.",
  },
  {
    id: "state",
    title: "Manage application state",
    description:
      "Choose local, shared, or server state strategies based on data ownership and complexity.",
  },
  {
    id: "testing",
    title: "Test and debug",
    description:
      "Validate critical flows and resolve defects early through focused testing and debugging.",
  },
  {
    id: "performance",
    title: "Optimize performance",
    description:
      "Improve rendering efficiency, bundle size, and perceived responsiveness.",
  },
  {
    id: "collaboration",
    title: "Collaborate across engineering teams",
    description:
      "Work closely with backend, QA, design, and DevOps to deliver reliable releases.",
  },
];
