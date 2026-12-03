import type { SimpleIcon } from "simple-icons";
import {
  siAntdesign,
  siAnthropic,
  siAxios,
  siBootstrap,
  siCss,
  siCursor,
  siExpress,
  siGit,
  siGithub,
  siGitlab,
  siHtml5,
  siJavascript,
  siJest,
  siMongodb,
  siMui,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReactquery,
  siRedux,
  siSass,
  siTailwindcss,
  siTestinglibrary,
  siTypescript,
} from "simple-icons";

export interface TechnologyBrand {
  id: string;
  name: string;
  icon: SimpleIcon;
  category:
    | "frontend"
    | "ui"
    | "state"
    | "backend"
    | "tools";
}

export const technologyBrands: TechnologyBrand[] = [
  { id: "react", name: "React", icon: siReact, category: "frontend" },
  { id: "nextjs", name: "Next.js", icon: siNextdotjs, category: "frontend" },
  {
    id: "typescript",
    name: "TypeScript",
    icon: siTypescript,
    category: "frontend",
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: siJavascript,
    category: "frontend",
  },
  { id: "html5", name: "HTML5", icon: siHtml5, category: "frontend" },
  { id: "css3", name: "CSS3", icon: siCss, category: "frontend" },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: siTailwindcss,
    category: "ui",
  },
  { id: "sass", name: "Sass", icon: siSass, category: "ui" },
  { id: "mui", name: "Material UI", icon: siMui, category: "ui" },
  { id: "antd", name: "Ant Design", icon: siAntdesign, category: "ui" },
  { id: "bootstrap", name: "Bootstrap", icon: siBootstrap, category: "ui" },
  { id: "redux", name: "Redux", icon: siRedux, category: "state" },
  {
    id: "tanstack-query",
    name: "TanStack Query",
    icon: siReactquery,
    category: "state",
  },
  {
    id: "context-api",
    name: "React Context",
    icon: siReact,
    category: "state",
  },
  { id: "axios", name: "Axios", icon: siAxios, category: "state" },
  { id: "nodejs", name: "Node.js", icon: siNodedotjs, category: "backend" },
  { id: "express", name: "Express.js", icon: siExpress, category: "backend" },
  { id: "mongodb", name: "MongoDB", icon: siMongodb, category: "backend" },
  { id: "git", name: "Git", icon: siGit, category: "tools" },
  { id: "github", name: "GitHub", icon: siGithub, category: "tools" },
  { id: "gitlab", name: "GitLab", icon: siGitlab, category: "tools" },
  { id: "jest", name: "Jest", icon: siJest, category: "tools" },
  {
    id: "testing-library",
    name: "Testing Library",
    icon: siTestinglibrary,
    category: "tools",
  },
  { id: "cursor", name: "Cursor", icon: siCursor, category: "tools" },
  { id: "claude", name: "Claude", icon: siAnthropic, category: "tools" },
];

export const technologyCategories = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Core libraries for building scalable product interfaces.",
  },
  {
    id: "ui",
    title: "UI Systems",
    description: "Styling systems and component libraries used in delivery.",
  },
  {
    id: "state",
    title: "State & Data",
    description: "Client state, server state, and API integration tooling.",
  },
  {
    id: "backend",
    title: "Backend Fundamentals",
    description: "Supporting stack knowledge for API-driven frontend work.",
  },
  {
    id: "tools",
    title: "Tools & Testing",
    description: "Version control, testing, and modern engineering tools.",
  },
] as const;

export const marqueeTechnologies = technologyBrands.filter((tech) =>
  [
    "react",
    "nextjs",
    "typescript",
    "javascript",
    "tailwind",
    "redux",
    "tanstack-query",
    "nodejs",
    "git",
    "github",
    "jest",
    "cursor",
  ].includes(tech.id),
);
