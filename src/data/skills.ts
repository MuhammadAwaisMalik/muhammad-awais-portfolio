import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SCSS",
    ],
  },
  {
    id: "ui",
    title: "UI & Styling",
    skills: ["Tailwind CSS", "Material UI", "Ant Design", "Bootstrap"],
  },
  {
    id: "state-api",
    title: "State Management & API",
    skills: [
      "Redux",
      "Redux Toolkit",
      "TanStack Query",
      "Context API",
      "React Hooks",
      "Axios",
      "REST APIs",
    ],
  },
  {
    id: "forms-i18n",
    title: "Forms & Internationalization",
    skills: [
      "React Hook Form",
      "Formik",
      "Yup",
      "next-intl",
      "Localization",
      "RTL Layouts",
    ],
  },
  {
    id: "backend",
    title: "Backend Fundamentals",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "testing",
    title: "Testing",
    skills: ["Jest", "React Testing Library", "Unit Testing"],
  },
  {
    id: "performance",
    title: "Performance",
    skills: [
      "SSR",
      "SSG",
      "Code Splitting",
      "Lazy Loading",
      "Image Optimization",
      "Responsive Design",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: ["Git", "GitHub", "GitLab", "Cursor", "Claude"],
  },
];
