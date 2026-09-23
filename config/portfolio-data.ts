import profile from "../public/profile.jpg";
import banner from "../public/bannernew.png";
import type { ComponentType } from "react";
import { AjalkarInfoLogo } from "@/components/svgs/ajalkar";
import Github from "@/components/svgs/github";
import India from "@/components/svgs/india";
import { UdayUI } from "@/components/svgs/udayui";
export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  logo?: ComponentType;
  date?: string;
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

export interface SkillCategory {
  category: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Uday",
    hindiName: "उदय",
    title: "Design Engineer",
    bio: "Design Engineer bridging design and development — obsessed with micro-interactions, responsive layouts, and crafting interfaces that feel intuitive.",
    // TODO: pick one — this doesn't match "Dhule, Maharashtra, India" on your resume.
    location: "Pune, India",
    coordinates: "18.5204° N, 73.8567° E",
    joinedDate: "September 2026",
    avatar: profile,
    bannerImage: banner, // NOTE: was pointing at an external X/Twitter media URL, which can expire or break — using your local banner asset instead.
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

  // TODO: "Independent Consultant" (2026–Present) and "UI Developer at Tech Agency"
  // (2024–2025) aren't experiences you've mentioned anywhere else, and the first is
  // dated in the future. If these are real, fill in the actual company/client names
  // and real dates. If they're placeholder text, remove this section entirely —
  // as a fresher, an empty experience section is safer than one a recruiter can
  // disprove, and it won't match your resume.
  experiences: [
    {
      role: "Software Devloper Intern",
      company: "Ajalkar Infotech Pvt. Ltd.",
      logo: AjalkarInfoLogo,
      period: "2026 Sept — Present",
      description:
        "Building responsive frontend interfaces and reusable UI patterns while contributing to production web application workflows.",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI Systems","Angular.js"],
    },
   
  ] as ExperienceItem[],

  projects: [
    // TODO: your Gram Panchayat Management System isn't listed here at all, even
    // though it's your most complete shipped project. Consider adding it — with
    // its real stack (HTML/CSS/JS frontend, PHP backend) rather than React, since
    // that's what's actually in the GitHub repo.
    {
      id: "nmu-study-hub",
      title: "NMU Study Hub",
      logo: India,
      date: "2025 — 2026",
      description:
        "A student-focused study platform for notes, video resources, quizzes, and previous-year question papers.",
      liveUrl: "https://nmustudyhub.vercel.app",
      githubUrl: "https://github.com/udayahire2/sass",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"], // TODO: confirm "Tiptap" and "CossUI" are real dependencies before re-adding
      problem:
        "Students needed one reliable place to find curriculum-specific study material without searching across scattered links and folders.",
      solution:
        "Designed a searchable resource hub that organizes study content by subject, semester, and material type.",
      // TODO: this project is "In Progress" per our earlier conversation — confirm
      // which of these features actually exist today vs. are planned, so the
      // portfolio doesn't overstate what's live.
      features: [
        "Search for notes by subject and semester",
        "Video lecture links",
        "Quizzes (planned)",
        "User authentication (planned)",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Next.js"], // TODO: remove SQLite here unless it's actually wired up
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
      logo: India,
      period: "2025 — Present",
      description:
        "Studying computer engineering with a focus on software architecture, scalable web systems, and human-computer interaction.",
      highlights: ["Data Structures & Algorithms", "System Design", "Database Systems", "Software Engineering"],
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "SSVPS's Bapusaheb Shivajirao Deore College of Polytechnic, Dhule (MSBTE)",
      logo: India,
      period: "2022 — 2025",
      description:
        "Completed core computer engineering coursework across programming, databases, networking, and full-stack web development.",
      highlights: ["C / C++ & Java", "Relational Databases", "Web Development", "Computer Networks"],
    },
  ] as EducationItem[],

  skills: [
    {
      category: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["PHP", "Node.js", "Express", "MySQL", "MongoDB"], // TODO: confirm which of these you've actually used vs. want to learn
    },
    {
      category: "Tools & Design",
      items: ["Figma", "Git", "GitHub", "VS Code", "Vercel", "Notion"],
    },
  ] as SkillCategory[],
};
