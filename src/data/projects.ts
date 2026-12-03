import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "mdm-control-center",
    title: "MDM Control Center",
    category: "Enterprise Device Management",
    shortDescription:
      "Enterprise Mobile Device Management platform for enrollment, inventory, geofencing, and operational reporting.",
    description:
      "An enterprise Mobile Device Management platform supporting device enrollment, inventory management, geofencing, administrative operations, and operational reporting across multiple agencies.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "next-intl",
    ],
    contributions: [
      "Device enrollment and inventory management interfaces",
      "Map-based geofencing using OpenLayers",
      "Analytics visualizations using ECharts",
      "Role-based navigation and permission-controlled actions",
      "Arabic localization and RTL layouts",
      "Android device management operations",
      "Quarantine, kiosk mode, lost mode, lock/unlock, and wipe/retire workflows",
      "Authentication testing using Jest and React Testing Library",
    ],
    features: [
      "Multi-agency device enrollment and inventory",
      "Geofencing and map-based operational views",
      "Analytics dashboards and reporting",
      "Permission-aware administrative actions",
      "Bilingual English/Arabic interfaces with RTL support",
      "Remote device operations and policy workflows",
    ],
    challenges: [
      "Coordinating complex multi-role workflows with clear permission boundaries",
      "Presenting dense operational data without overwhelming administrators",
      "Supporting bilingual layouts while preserving usability and visual consistency",
      "Integrating map and chart visualizations into actionable management screens",
    ],
    architecture: [
      "Next.js application structure with TypeScript for maintainable enterprise UI",
      "Redux Toolkit for shared application state across operational modules",
      "TanStack Query for server-state fetching, caching, and synchronization",
      "next-intl for localization and RTL-aware interface composition",
      "Reusable component patterns for forms, tables, maps, and analytics widgets",
    ],
    featured: true,
    visualTone: "navy",
  },
  {
    slug: "ptcl-ufone-upaisa",
    title: "PTCL, Ufone & UPaisa Digital Platforms",
    category: "Telecom & Digital Wallet",
    shortDescription:
      "Customer self-care portals and digital wallet marketing experiences for major telecom brands.",
    description:
      "Telecom customer self-care portals and digital wallet marketing platforms supporting account management, payments, usage tracking, and localized digital experiences.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Ant Design",
      "Redux",
      "next-intl",
    ],
    contributions: [
      "Customer account management",
      "Payment workflows",
      "Usage tracking",
      "Subscription management",
      "Online shopping",
      "Complaint management",
      "OTP authentication",
      "Localized routing",
      "UPaisa digital wallet marketing experience",
      "Raast, CNIC, and bank transfer information",
    ],
    features: [
      "Self-care account and subscription management",
      "Payments and usage visibility",
      "Complaint and support workflows",
      "OTP-based authentication",
      "Localized routing for regional experiences",
      "Digital wallet marketing content and information flows",
    ],
    challenges: [
      "Supporting multiple brand experiences with shared frontend patterns",
      "Keeping payment and account workflows clear across localized routes",
      "Balancing marketing presentation with functional self-care utility",
      "Maintaining consistency across complex customer journey screens",
    ],
    architecture: [
      "Next.js for structured routing and localized customer journeys",
      "Ant Design for consistent enterprise UI primitives",
      "Redux for shared client state across portal modules",
      "next-intl for multilingual routing and content presentation",
    ],
    featured: true,
    visualTone: "teal",
  },
  {
    slug: "telenor-mfs-portals",
    title: "Telenor MFS Portals",
    category: "Mobile Financial Services",
    shortDescription:
      "Enterprise portals supporting merchant operations, transfers, bill payments, and back-office management.",
    description:
      "Enterprise portals supporting mobile financial services and operational management across merchant and back-office workflows.",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "TanStack Query",
      "React Hook Form",
    ],
    contributions: [
      "Merchant and back-office portals",
      "Bill payments and money transfers",
      "Cash services and transaction reversals",
      "Call center modules",
      "User and subscriber management",
      "Product and profile management",
      "Configuration tools",
      "Reporting and data exports",
      "Form validation and API integration",
    ],
    features: [
      "Merchant and operational portal experiences",
      "Payments, transfers, and cash service workflows",
      "Call center and subscriber management modules",
      "Configuration and reporting tooling",
      "Validated forms connected to REST APIs",
    ],
    challenges: [
      "Modeling multi-step financial workflows with clear validation feedback",
      "Supporting operational tools used by different internal roles",
      "Keeping reporting and export flows usable for day-to-day operations",
      "Maintaining reliable form and API integration patterns across modules",
    ],
    architecture: [
      "React application modules organized around operational domains",
      "Redux Toolkit for shared portal state",
      "TanStack Query for asynchronous data synchronization",
      "React Hook Form for structured validation across complex forms",
    ],
    featured: true,
    visualTone: "slate",
  },
  {
    slug: "lyca-mobile-self-care",
    title: "Lyca Mobile Self-Care",
    category: "MVNO Customer Portal",
    shortDescription:
      "MVNO self-care platform for plans, payments, usage history, SIM/eSIM management, and support journeys.",
    description:
      "An MVNO customer self-care platform supporting mobile account and subscription management across plan purchases, payments, roaming, and support experiences.",
    technologies: [
      "Next.js",
      "React.js",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "next-intl",
    ],
    contributions: [
      "Plan purchases and renewals",
      "Top-ups and payments",
      "Usage history",
      "Family plans",
      "Roaming",
      "SIM/eSIM management",
      "Onboarding and KYC-related integrations",
      "Protected routing",
      "Spain market-specific payment integrations using Adyen",
      "Store locator and support pages",
    ],
    features: [
      "Plan purchase and renewal journeys",
      "Top-up and payment flows",
      "Usage history and roaming visibility",
      "Family plan and SIM/eSIM management",
      "Protected account routes",
      "Market-specific payment and support experiences",
    ],
    challenges: [
      "Supporting market-specific payment integrations without fragmenting the UX",
      "Guiding customers through multi-step onboarding and account actions",
      "Protecting authenticated routes while keeping journeys discoverable",
      "Presenting usage and subscription data clearly across device sizes",
    ],
    architecture: [
      "Next.js for customer-facing routing and localized experiences",
      "Redux Toolkit and TanStack Query for client and server state separation",
      "Tailwind CSS for consistent responsive UI patterns",
      "Protected routing for authenticated self-care workflows",
    ],
    featured: true,
    visualTone: "ember",
  },
  {
    slug: "bsms-bulk-sms",
    title: "BSMS: Bulk SMS Management System",
    category: "Enterprise Messaging Platform",
    shortDescription:
      "Enterprise platform for bulk SMS and voice OBD campaign management, reporting, and administration.",
    description:
      "An enterprise platform for bulk SMS and voice OBD campaign management with scheduling, templates, reporting, and white-label administrative workflows.",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "React Hook Form",
    ],
    contributions: [
      "Campaign scheduling",
      "Template management",
      "Phonebook management",
      "Delivery reporting",
      "Customer and package management",
      "Sender masking",
      "Billing and revenue reports",
      "White-label configuration portal",
      "Role-based administrative workflows",
    ],
    features: [
      "Campaign creation and scheduling",
      "Template and phonebook management",
      "Delivery and billing reports",
      "Customer and package administration",
      "White-label configuration controls",
      "Role-based operational workflows",
    ],
    challenges: [
      "Organizing dense campaign and reporting tools into understandable modules",
      "Supporting white-label configuration without brittle UI assumptions",
      "Handling role-based administrative differences across workflows",
      "Keeping form-heavy operational screens efficient and clear",
    ],
    architecture: [
      "React modules for campaign, reporting, and administration domains",
      "Redux Toolkit and TanStack Query for operational state management",
      "React Hook Form for campaign and configuration forms",
      "Reusable admin UI patterns for tables, filters, and reports",
    ],
    featured: false,
    visualTone: "forest",
  },
  {
    slug: "ericsson-connected-recycling",
    title: "Ericsson Connected Recycling",
    category: "Operations & Marketplace",
    shortDescription:
      "Reverse-supply-chain and recycling operations platform with dashboards, logistics workflows, and marketplace features.",
    description:
      "A reverse-supply-chain and recycling operations platform supporting operational dashboards, collection management, analytics, and marketplace workflows.",
    technologies: ["React.js", "Redux", "Axios", "Leaflet"],
    contributions: [
      "Operational dashboards",
      "Collection point management",
      "Delivery workflows",
      "User and brand management",
      "Analytics visualizations",
      "Marketplace workflows",
      "Cart and order management",
      "Seller store settings",
    ],
    features: [
      "Operational dashboards and analytics",
      "Collection point and delivery management",
      "User and brand administration",
      "Marketplace cart and order flows",
      "Seller store configuration",
      "Map-assisted operational views",
    ],
    challenges: [
      "Connecting logistics workflows with marketplace interactions in one product surface",
      "Visualizing operational data in a way that supports day-to-day decisions",
      "Supporting map-based views alongside administrative management screens",
      "Keeping seller and operational roles clear within shared interfaces",
    ],
    architecture: [
      "React frontend with Redux for shared application state",
      "Axios-based REST API integration for operational data",
      "Leaflet for map-oriented collection and logistics views",
      "Modular screens for dashboards, marketplace, and administration",
    ],
    featured: false,
    visualTone: "midnight",
  },
  {
    slug: "maroc-telecom-wallet",
    title: "Maroc Telecom Wallet Portals",
    category: "Digital Wallet",
    shortDescription:
      "Consumer and agent digital wallet portals for transfers, bill payments, airtime, and agent operations.",
    description:
      "Consumer and agent digital wallet portals supporting transfers, bill payments, merchant payments, and agent cash workflows.",
    technologies: ["React.js", "Ant Design", "Formik", "Axios"],
    contributions: [
      "Money transfers",
      "Fatourati bill payments",
      "Airtime purchases",
      "Merchant payments",
      "Transaction history",
      "Approval workflows",
      "Agent cash-in and cash-out",
      "Registration and commissions",
      "Hierarchy management",
    ],
    features: [
      "Consumer wallet transfers and payments",
      "Bill payment and airtime purchase flows",
      "Merchant payment experiences",
      "Agent cash-in and cash-out operations",
      "Approval and hierarchy management",
      "Transaction history visibility",
    ],
    challenges: [
      "Supporting distinct consumer and agent journeys with shared wallet concepts",
      "Implementing approval and hierarchy workflows with clear status feedback",
      "Keeping financial action forms reliable and easy to complete",
      "Organizing dense transactional history and operational tools",
    ],
    architecture: [
      "React portals built with Ant Design UI components",
      "Formik for structured form handling across wallet actions",
      "Axios for REST API communication",
      "Role-oriented screens for consumer and agent workflows",
    ],
    featured: false,
    visualTone: "sand",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
