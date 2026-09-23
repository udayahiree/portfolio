import type { Project } from "@/types";

export const projects: Project[] = [
  { id: "portfolio-platform", title: "Portfolio platform", description: "A fast, accessible portfolio built with the Next.js App Router.", technologies: ["Next.js", "TypeScript", "Tailwind CSS"], href: "https://github.com/" },
  { id: "analytics-dashboard", title: "Analytics dashboard", description: "A focused dashboard for turning product metrics into decisions.", technologies: ["React", "Node.js", "PostgreSQL"] },
  { id: "commerce-starter", title: "Commerce starter", description: "A reliable foundation for content-rich ecommerce experiences.", technologies: ["Next.js", "Stripe", "Prisma"] },
];
