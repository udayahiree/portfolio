import profile from "../public/profile.png";
import type { ComponentType } from "react";
import { AjalkarInfoLogo } from "@/components/svgs/ajalkar";
import { UdayUI } from "@/components/svgs/udayui";
import { NMULogo } from "@/components/svgs/nmu";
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
    bannerImage: "https://images.pexels.com/photos/33240607/pexels-photo-33240607.jpeg",
    availabilityText: "Available for Q3/Q4 projects",
  },

  socials: {
    email: "udayahire16@gmail.com",
    linkedin: "https://www.linkedin.com/in/uday-ahire-0855b22b4/",
    github: "https://github.com/udayahire2",
    framerCommunity: "https://www.framer.com/@udayahire2/",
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
      date: "2025",
      status: "working",
      description:
        "Centralized academic resource hub for engineering students to quickly access curriculum notes, syllabus archives, and previous-year question papers.",
      githubUrl: "https://github.com/udayahire2/sass",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      problem:
        "Students needed one reliable place to find curriculum-specific study material without searching across scattered links and folders.",
      solution:
        "Designed a searchable resource hub that organizes study content by subject, semester, and material type.",
      features: [
        "Searchable notes categorized by subject and semester",
        "Curated video lecture links and syllabus materials",
        "Previous-year question papers archive",
        "Fast client-side filtering and responsive reading experience",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
      architecture: "Server-rendered pages for better SEO on content-heavy routes.",
      challenges: [
        "Handling large PDF uploads for study material",
        "Keeping search fast on low-bandwidth connections",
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
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "GSAP"],
    },
    {
      category: "Backend & Databases",
      items: ["Node.js", "Express", "MySQL", "MongoDB"],
    },
    {
      category: "Tools & Design",
      items: ["Figma", "Git", "GitHub", "Vercel"],
    },
  ] as SkillCategory[],
};
