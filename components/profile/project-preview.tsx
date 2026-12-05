"use client";

import type { ProjectItem } from "@/config/portfolio-data";
import Image from "next/image";
import { Search, FileText, Copy, ArrowUpRight } from "lucide-react";

interface ProjectPreviewStageProps {
  project: ProjectItem;
}

const STAGE_THEMES: Record<
  string,
  {
    bgClass: string;
    glowClass: string;
  }
> = {
  "nmu-study-hub": {
    bgClass:
      "bg-gradient-to-b from-[#D4E2FA] via-[#DFEAFE] to-[#EDF3FF] dark:from-[#0B142C] dark:via-[#0F1B3A] dark:to-[#111E40]",
    glowClass: "bg-blue-400/20 dark:bg-blue-500/15",
  },
  "uday-ui": {
    bgClass:
      "bg-gradient-to-b from-[#DCE5EE] via-[#E5ECF4] to-[#EFF4F9] dark:from-[#151A22] dark:via-[#191F29] dark:to-[#1C232E]",
    glowClass: "bg-zinc-400/20 dark:bg-sky-400/10",
  },
  "svg-logo-illustrator": {
    bgClass:
      "bg-gradient-to-b from-[#D9E8FC] via-[#E9F1FD] to-[#F5F8FF] dark:from-[#0C162E] dark:via-[#101C38] dark:to-[#131D36]",
    glowClass: "bg-blue-500/20 dark:bg-blue-500/15",
  },
};

function MiniWindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 border-b border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/90 dark:bg-zinc-900/90">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
      </div>
      <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 truncate max-w-[160px]">
        {title}
      </span>
      <span className="w-7" />
    </div>
  );
}

function NmuWindowContent() {
  return (
    <div className="p-3 sm:p-3.5 flex flex-col gap-2.5 bg-white dark:bg-[#0D111A] text-left">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-800/80 border border-black/[0.05] dark:border-white/[0.06] flex-1">
          <Search className="w-3 h-3 text-zinc-400 shrink-0" />
          <span className="text-[10px] text-zinc-400 truncate">
            Search notes, syllabus, PYQs...
          </span>
        </div>
        <span className="px-2 py-1 rounded-md bg-blue-600 text-white text-[9px] font-semibold shrink-0">
          Sem IV
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          { code: "DSA", count: "14 PDFs" },
          { code: "DBMS", count: "9 PDFs" },
          { code: "CN", count: "11 PDFs" },
        ].map((sub) => (
          <div
            key={sub.code}
            className="p-2 rounded-lg border border-black/[0.06] dark:border-white/[0.07] bg-zinc-50/70 dark:bg-zinc-900/60"
          >
            <div className="flex items-center gap-1">
              <FileText className="w-2.5 h-2.5 text-blue-500 shrink-0" />
              <span className="text-[10px] font-semibold text-zinc-800 dark:text-zinc-100">
                {sub.code}
              </span>
            </div>
            <p className="text-[9px] text-zinc-400 mt-1">{sub.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function UdayUiWindowContent() {
  return (
    <div className="relative overflow-hidden bg-neutral-100 dark:bg-zinc-900 px-3.5 py-2.5 text-center flex flex-col justify-between min-h-[122px]">
      {/* Background Image with top gradient masking matching udx/components/landing/hero-landing.tsx */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://pbs.twimg.com/media/HQyMQMlWgAAGbTa?format=jpg&name=large"
        alt=""
        loading="lazy"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-85 dark:opacity-35 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_18%,black_45%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.4)_18%,black_45%,black_100%)]"
      />
      <div className="pointer-events-none absolute inset-0 bg-white/25 dark:bg-zinc-950/55" />

      {/* Top Mini Navbar */}
      <div className="relative z-10 flex items-center justify-between text-[9px] mb-2">
        <span className="font-semibold tracking-tight text-neutral-900 dark:text-white">
          UdayUI
        </span>
        <div className="flex items-center gap-2 text-neutral-700 dark:text-zinc-300 font-medium">
          <span>Components</span>
          <span>Changelog</span>
        </div>
      </div>

      {/* Center Hero Content */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-medium bg-white/75 dark:bg-zinc-900/75 text-neutral-800 dark:text-zinc-200 border border-neutral-200/70 dark:border-white/10 backdrop-blur-sm">
          UdayUI v1.0 is now live
        </span>

        <p className="text-[11.5px] sm:text-[12.5px] font-bold tracking-tight leading-[1.12] text-neutral-900 dark:text-white max-w-[260px]">
          React components for modern web apps.
        </p>

        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-[8.5px] font-medium">
            Explore Components
            <ArrowUpRight className="w-2.5 h-2.5" />
          </span>
          <span className="px-2 py-0.5 rounded-full bg-neutral-50/90 dark:bg-zinc-800/90 border border-neutral-200 dark:border-white/10 text-neutral-800 dark:text-zinc-200 text-[8.5px] font-medium">
            Changelog
          </span>
        </div>
      </div>
    </div>
  );
}

function SvgIllustratorWindowContent() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-[#0B0F19] px-3 py-3 text-center">
      {/* Scenic Meadow Hero Backdrop matching showcase/src/App.tsx */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_78%,transparent_100%)]"
      >
        <Image
          src="/hero-meadow.jpg"
          alt=""
          fill
          sizes="420px"
          className="object-cover object-[50%_38%] opacity-85 dark:opacity-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_68%_62%_at_50%_52%,rgba(255,255,255,0.78),rgba(255,255,255,0.2))] dark:bg-[radial-gradient(ellipse_68%_62%_at_50%_52%,rgba(11,15,25,0.72),rgba(11,15,25,0.35))]" />
      </div>

      {/* Floating Craft Dock Pill */}
      <div className="relative z-10 flex justify-center mb-2">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 dark:border-white/15 bg-white/90 dark:bg-zinc-900/85 px-2.5 py-0.5 shadow-2xs backdrop-blur-md">
          <span className="font-mono text-[9px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
            svg-logo-illustrator
          </span>
          <span className="h-2.5 w-px bg-zinc-200 dark:bg-zinc-700" />
          <span className="inline-flex items-center gap-0.5 text-[8.5px] font-medium text-zinc-600 dark:text-zinc-300">
            GitLab
            <ArrowUpRight className="w-2.5 h-2.5 opacity-70" />
          </span>
        </div>
      </div>

      {/* Hero Headline */}
      <div className="relative z-10">
        <p className="text-[12px] sm:text-[13px] font-bold tracking-[-0.03em] leading-[1.15] text-zinc-950 dark:text-white">
          Custom SVG logos,
          <br />
          built from your codebase.
        </p>

        {/* Quick Setup CLI Pill */}
        <div className="mt-2 flex justify-center">
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-zinc-200/90 dark:border-white/15 bg-white/95 dark:bg-zinc-900/90 px-2.5 py-1 font-mono text-[8.5px] font-medium text-zinc-800 dark:text-zinc-200 shadow-2xs backdrop-blur-md">
            <span className="truncate">
              npx skills add https://gitlab.com/udayahire16/svg-logo-illustrator
            </span>
            <Copy className="w-2.5 h-2.5 shrink-0 text-zinc-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GenericWindowContent({ project }: { project: ProjectItem }) {
  return (
    <div className="p-3.5 bg-white dark:bg-[#111215] text-left flex flex-col gap-2">
      <div className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
        {project.title}
      </div>
      <div className="flex flex-wrap gap-1">
        {project.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-[9px] font-mono text-zinc-600 dark:text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectPreviewStage({ project }: ProjectPreviewStageProps) {
  const theme = STAGE_THEMES[project.id] ?? {
    bgClass:
      "bg-gradient-to-b from-zinc-100 to-zinc-200/80 dark:from-zinc-900 dark:to-zinc-950",
    glowClass: "bg-primary/15",
  };

  const Logo = project.logo;

  return (
    <div
      data-protected="true"
      className={`relative w-full h-[215px] sm:h-[250px] rounded-2xl overflow-hidden border border-black/[0.06] dark:border-white/[0.08] ${theme.bgClass} select-none flex flex-col justify-between transition-[border-color] duration-200 group-hover:border-black/15 dark:group-hover:border-white/20`}
    >
      {/* Subtle top-right action indicator */}
      <div className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-white/75 dark:bg-zinc-900/75 backdrop-blur-md border border-black/[0.06] dark:border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <ArrowUpRight className="w-3.5 h-3.5 text-foreground" />
      </div>

      {/* Upper backdrop with centered floating app logo */}
      <div className="relative flex-1 flex items-center justify-center pt-3 pb-2">
        <div
          className={`absolute w-24 h-24 rounded-full blur-2xl pointer-events-none ${theme.glowClass}`}
          aria-hidden="true"
        />
        <div className="relative z-10 w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105">
          {Logo && <Logo className="w-9 h-9 object-contain drop-shadow-sm" />}
        </div>
      </div>

      {/* Elevated peeking UI window mockup */}
      <div className="px-5 sm:px-8 pt-1">
        <div className="rounded-t-xl overflow-hidden border border-b-0 border-black/[0.08] dark:border-white/[0.1] shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_-8px_30px_-10px_rgba(0,0,0,0.55)] translate-y-1.5 group-hover:translate-y-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]">
          <MiniWindowChrome
            title={
              project.liveUrl
                ? project.liveUrl.replace("https://", "")
                : `${project.id}.app`
            }
          />
          {project.id === "nmu-study-hub" ? (
            <NmuWindowContent />
          ) : project.id === "uday-ui" ? (
            <UdayUiWindowContent />
          ) : project.id === "svg-logo-illustrator" ? (
            <SvgIllustratorWindowContent />
          ) : (
            <GenericWindowContent project={project} />
          )}
        </div>
      </div>
    </div>
  );
}
