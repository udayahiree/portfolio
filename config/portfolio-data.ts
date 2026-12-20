import profile from "../public/profile.jpg";
import type { ComponentType } from "react";
import { AjalkarInfoLogo } from "@/components/svgs/ajalkar";
import { UdayUI } from "@/components/svgs/udayui";
import { NMULogo } from "@/components/svgs/nmu";
import { SvgLogoIllustrator } from "@/components/svgs/svg-logo-illustrator";
import { NMUUniversityLogo } from "@/components/svgs/nmu-university";
import { SSVPSLogo } from "@/components/svgs/ssvps";
export type ProjectStatus = "working" | "complete";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  logo?: ComponentType<{ className?: string }>;
  date?: string;
  status?: ProjectStatus;
  hidden?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];


  // Detailed drawer info
  problem?: string;
  solution?: string;
  features?: string[];
  techStack?: string[];
  architecture?: string;
  challenges?: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  logo?: ComponentType<{ className?: string }>;
  period: string;
  description?: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  logo?: ComponentType<{ className?: string }>;
  period: string;
  description?: string;
  highlights?: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Uday Ahire",
    hindiName: "उदय",
    title: "Design Engineer",
    bio: "Frontend & Design Engineer specializing in React, Next.js, and UI design systems. I build fast, accessible web applications with polished micro-interactions.",
    location: "Pune, India",
    avatar: profile,
    availabilityText: "Available for Q3/Q4 projects",
  },

  socials: {
    email: "udayahire16@gmail.com",
    linkedin: "https://www.linkedin.com/in/uday-ahire-0855b22b4/",
    github: "https://github.com/udayahiree",
  },

  resume: {
    docsUrl:
      "https://docs.google.com/document/d/1a_WQjX1hZ0Ac7_IpEMIJ5CET2LY_0QIN/edit?usp=sharing&ouid=108987513110266459272&rtpof=true&sd=true",
    downloadUrl: "/udayahire-resume.pdf",
    googleDocsExportUrl:
      "https://docs.google.com/document/d/1a_WQjX1hZ0Ac7_IpEMIJ5CET2LY_0QIN/export?format=pdf",
  },

  about: {
    paragraphs: [
      "I craft web products at the intersection of clean visual design and scalable frontend code. Focused on building production-grade React interfaces, accessible UI component primitives, and responsive user experiences.",
    ],
    highlights: [
      {
        title: "Development Philosophy",
        description:
          "Ship fast, keep code maintainable, and prioritize composability. I build with strict TypeScript, optimized re-renders, and modular design tokens that scale without unnecessary complexity.",
      },
    ],
  },

  experiences: [
    {
      role: "Software Developer Intern",
      company: "Ajalkar Infotech Pvt. Ltd.",
      logo: AjalkarInfoLogo,
      period: "2026 Sept — Present",
      description:
        "Developing responsive client-facing interfaces, reusable design system components, and optimizing production frontend workflows with React, Next.js, and TypeScript.",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI Systems", "Angular.js"],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "nmu-study-hub",
      title: "NMU Study Hub",
      logo: NMULogo,
      date: "2026",
      status: "complete",
      description:
        "Unified academic workspace for NMU students and faculty — lecture notes, previous-year question papers (PYQs), campus facilities, contributor library, and admin moderation across web and mobile.",
      liveUrl: "https://nmustudyhub.vercel.app",
      githubUrl: "https://gitlab.com/udayahire16/nmu",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Expo", "Spring Boot"],
      problem:
        "NMU students had to hunt across scattered WhatsApp groups, Google Drive folders, and broken links to find semester-specific notes, syllabus PDFs, and past question papers.",
      solution:
        "Built and shipped a full-stack monorepo platform with a Next.js web app, Expo React Native mobile app, and Spring Boot 3 REST API featuring categorized study libraries, in-browser PDF previews, JWT auth, and moderated contributor uploads.",
      features: [
        "Searchable academic library for PYQs, lecture notes, and study materials with in-browser PDF.js previews",
        "Campus facilities directory, contributor leaderboard, and role-based user profiles",
        "Moderated upload & admin material management workflow (/admin/add-material) with JWT security",
        "Cross-platform Turborepo monorepo with Next.js 16 web, Expo 58 mobile, and Spring Boot 3 API",
      ],
      techStack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "PDF.js",
        "Expo 58",
        "React Native",
        "Spring Boot 3",
        "Java 21",
        "PostgreSQL / MSSQL",
        "Flyway",
        "Turborepo",
      ],
      architecture:
        "pnpm + Turborepo monorepo sharing OpenAPI-generated TypeScript types (@nmu/shared-types), shared constants, and lint/TS configs across Next.js 16 web, Expo 58 mobile, and a Spring Boot 3.3 (Java 21, JPA, Flyway, JWT) backend.",
      challenges: [
        "Keeping OpenAPI-generated TypeScript contracts synchronized across Next.js web, Expo mobile, and Spring Boot 3",
        "Rendering smooth in-browser PDF previews with PDF.js while keeping mobile and low-bandwidth campus loads fast",
      ],
    },
    {
      id: "uday-ui",
      title: "UdayUI",
      logo: UdayUI,
      date: "2026",
      status: "complete",
      description:
        "Composable React UI library and design system featuring accessible primitives, theme tokens, and smooth motion interactions.",
      liveUrl: "https://udayui.vercel.app",
      githubUrl: "https://github.com/udayahire2/udx-designs",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"],
      problem: "Needed accessible, animated components without heavy setup or boilerplate.",
      solution: "Built a composable component library with design tokens, theme support, and polished micro-interactions.",
      features: [
        "Composable, reusable primitives",
        "Dark and light theme support",
        "Accessible ARIA attributes",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
      architecture: "Modular design tokens using CSS variables, with Framer Motion for animation.",
      challenges: ["Keeping bundle size small while preserving smooth animations"],
    },
    {
      id: "svg-logo-illustrator",
      title: "SVG Logo Illustrator",
      logo: SvgLogoIllustrator,
      date: "2026",
      status: "complete",
      description:
        "AI agent skill and showcase web app for synthesizing modern, illustrative SVG brand marks and app icons with a one-click CLI install pill and 3-row marquee.",
      liveUrl: "https://svglogoillustrator.vercel.app/",
      githubUrl: "https://gitlab.com/udayahire16/svg-logo-illustrator",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "AI Skill"],
      problem:
        "Generic icon sets and template logos lack brand character, and hand-crafting layered gradient SVG marks takes significant iteration.",
      solution:
        "Created a reusable AI agent skill and interactive showcase featuring a one-click CLI install pill (npx skills add) and a 3-row marquee of original SVG brand marks.",
      features: [
        "One-click CLI install command (npx skills add)",
        "3-row infinite marquee of original synthesized SVG brand marks",
        "Squircle-framed, layered gradient, and tactile glass SVG aesthetics",
        "Responsive showcase built with React 19, Vite 8, and Tailwind CSS v4",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      architecture:
        "Static Vite + React 19 single-page showcase with Tailwind CSS v4 and Lucide icons.",
      challenges: [
        "Keeping complex multi-gradient SVGs crisp and lightweight across sizes",
      ],
    },
  ] as ProjectItem[],

  education: [
    {
      degree: "Bachelor of Engineering, Computer Engineering",
      institution: "Gangamai College of Engineering (KBC North Maharashtra University)",
      logo: NMUUniversityLogo,
      period: "2025 — Present",
      description:
        "Studying computer engineering with a focus on software architecture, scalable web systems, and human-computer interaction.",
      highlights: ["Data Structures & Algorithms", "System Design", "Database Systems", "Software Engineering"],
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "SSVPS's Bapusaheb Shivajirao Deore College of Polytechnic, Dhule (MSBTE)",
      logo: SSVPSLogo,
      period: "2022 — 2025",
      description:
        "Completed core computer engineering coursework across programming, databases, networking, and full-stack web development.",
      highlights: ["C / C++ & Java", "Relational Databases", "Web Development", "Computer Networks"],
    },
  ] as EducationItem[],

  skills: [
    {
      category: "Frontend & UI Systems",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "GSAP", "Angular.js", "Expo"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "Express", "Spring Boot", "MySQL", "MongoDB"],
    },
    {
      category: "Tools & Design",
      items: ["Figma", "Git", "GitHub", "Turborepo", "Vercel"],
    },
  ] as SkillCategory[],
};
