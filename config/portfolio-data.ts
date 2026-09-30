import profile from "../public/profile.png";
import banner from "../public/bannernew.png";
import type { ComponentType } from "react";
import { AjalkarInfoLogo } from "@/components/svgs/ajalkar";
import Github from "@/components/svgs/github";
import India from "@/components/svgs/india";
import { UdayUI } from "@/components/svgs/udayui";
import { NMULogo } from "@/components/svgs/nmu";
import { NMUUniversityLogo } from "@/components/svgs/nmu-university";
import { SSVPSLogo } from "@/components/svgs/ssvps";
export type ProjectStatus = "working" | "complete";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  logo?: ComponentType;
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
  logo?: ComponentType;
  period: string;
  description?: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  logo?: ComponentType;
  period: string;
  description?: string;
  highlights?: string[];
}

export interface FigmaDesignItem {
  id: string;
  title: string;
  imageUrl: string;
  liveUrl?: string;
  downloadUrl?: string;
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
    bio: "Design Engineer bridging design and development — obsessed with micro-interactions, responsive layouts, and crafting interfaces that feel intuitive.",
    location: "Pune, India",
    avatar: profile,
    bannerImage: "https://images.pexels.com/photos/36601668/pexels-photo-36601668.jpeg",
    footerBannerImage: "https://images.pexels.com/photos/14992411/pexels-photo-14992411.jpeg",
    availabilityText: "Available for Q3/Q4 projects",
  },

  socials: {
    email: "udayahire16@gmail.com",
    linkedin: "https://www.linkedin.com/in/uday-ahire-0855b22b4/",
    github: "https://github.com/udayahire2",
    framerCommunity: "https://www.framer.com/@udayahire2/",
  },

  about: {
    paragraphs: [
      "My journey began with curiosity about how things work on the web, which quickly grew into a passion for the intersection of design and engineering. Since then, I've focused on frontend architecture, micro-interactions, and the overall user experience.",
    ],
    highlights: [
      {
        title: "What I Build",
        description:
          "I build interactive web applications with React and Next.js, paying close attention to the details that are easy to overlook — performance, accessibility, and interfaces that feel responsive and natural to use.",
      },
      {
        title: "Development Philosophy",
        description:
          "Ship thoughtfully, iterate quickly, and write code that's easy to change or remove. I favor composable UI components, strict typing, and keeping state as local as possible for long-term maintainability.",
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
        "Building responsive frontend interfaces and reusable UI patterns while contributing to production web application workflows.",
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
        "A student-focused study platform for notes, video resources, quizzes, and previous-year question papers.",
      liveUrl: "https://nmustudyhub.vercel.app",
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
        "A React component library and design system focused on reusable, accessible, and animated interface primitives.",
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
      category: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript(Learning)", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express", "MySQL", "MongoDB"],
    },
    {
      category: "Tools & Design",
      items: ["Figma", "Git", "GitHub", "VS Code", "Vercel", "Notion"],
    },
  ] as SkillCategory[],

  figmaDesigns: [
    {
      id: "design-1",
      title: "E-Commerce App UI Kit",
      imageUrl: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Placeholder
      liveUrl: "https://figma.com",
      downloadUrl: "https://figma.com",
    },
    {
      id: "design-2",
      title: "Finance Dashboard Template",
      imageUrl: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Placeholder
      liveUrl: "https://figma.com",
      downloadUrl: "https://figma.com",
    },
  ] as FigmaDesignItem[],
};
