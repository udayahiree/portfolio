"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerPopup,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import {
  X,
  ExternalLink,
  Code,
  Check,
  Sparkles,
  AlertCircle,
  Cpu,
  Zap,
  Layers,
  Calendar,
} from "lucide-react";
import {
  ProjectStatusBadge,
  type ProjectStatus,
} from "@/components/profile/project-status-badge";
import { Button } from "@/components/ui/button";

interface ProjectDrawerProps {
  children: React.ReactNode;
  project: {
    title: string;
    description: string;
    problem: string;
    solution: string;
    features: string[];
    techStack: string[];
    architecture: string;
    challenges?: string[];
    date?: string;
    status?: ProjectStatus;
    logo?: React.ComponentType;
    demoUrl?: string;
    githubUrl?: string;
  };
}

export function ProjectDrawer({ children, project }: ProjectDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div onClick={() => setOpen(true)} className="inline-block cursor-pointer">
        {children}
      </div>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerPopup className="max-h-[92vh] md:max-w-[760px] md:mx-auto border-t border-border/70 md:rounded-t-2xl shadow-2xl bg-background/95 backdrop-blur-xl">
          {/* Mobile Drag Indicator */}
          <div className="w-12 h-1.5 bg-muted-foreground/20 rounded-full mx-auto mt-3 mb-1 sm:hidden" />

          <div className="flex flex-col h-full overflow-y-auto scrollbar-hide pb-12">
            {/* Header Section */}
            <DrawerHeader className="relative text-left px-5 sm:px-8 pt-5 sm:pt-6 pb-5 border-b border-border/40">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="absolute right-4 sm:right-6 top-4 sm:top-6 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Status Row */}
              <div className="flex items-center gap-3 pr-10 flex-wrap">
                {project.logo && (
                  <Button
                    variant="secondary"
                    size="icon"
                    className="w-9 h-9 squircle rounded-xl shrink-0 p-1 pointer-events-none cursor-default shadow-2xs [&_svg]:size-auto [&_svg]:max-w-full [&_svg]:max-h-full [&_img]:object-contain"
                  >
                    <project.logo />
                  </Button>
                )}
                <DrawerTitle className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  {project.title}
                </DrawerTitle>
                {project.status && (
                  <ProjectStatusBadge status={project.status} size="md" />
                )}
                {project.date && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground/90 bg-muted/40 border border-border/40 px-2.5 py-0.5 rounded-full">
                    <Calendar className="w-3 h-3" />
                    {project.date}
                  </span>
                )}
              </div>

              {/* Subtitle / Overview */}
              <DrawerDescription className="text-sm sm:text-[15px] mt-2.5 text-muted-foreground leading-relaxed max-w-2xl">
                {project.description}
              </DrawerDescription>

              {/* Quick Actions Row */}
              <div className="flex items-center gap-4 mt-4 pt-1 flex-wrap">
                {project.demoUrl && project.demoUrl !== "#" && (
                  <Button
                    variant="link"
                    size="sm"
                    className="h-auto p-0 font-semibold text-xs sm:text-sm text-primary hover:text-primary/80 gap-1.5"
                    render={<a href={project.demoUrl} target="_blank" rel="noreferrer" />}
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </Button>
                )}
                {project.githubUrl && project.githubUrl !== "#" && (
                  <Button
                    variant="link"
                    size="sm"
                    className="h-auto p-0 font-medium text-xs sm:text-sm text-muted-foreground hover:text-primary gap-1.5"
                    render={<a href={project.githubUrl} target="_blank" rel="noreferrer" />}
                  >
                    <Code className="w-4 h-4" /> Source Code
                  </Button>
                )}
              </div>
            </DrawerHeader>

            {/* Content Body */}
            <div className="px-5 sm:px-8 flex flex-col gap-8 mt-6">
              {/* Problem & Solution Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Problem Card */}
                {project.problem && (
                  <div className="flex flex-col gap-2 p-4 sm:p-5 rounded-xl border border-amber-500/20 bg-amber-500/[0.03] dark:bg-amber-500/[0.05]">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-amber-600 dark:text-amber-400">
                      <AlertCircle className="w-4 h-4" />
                      <span>The Challenge</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-foreground/80 mt-1">
                      {project.problem}
                    </p>
                  </div>
                )}

                {/* Solution Card */}
                {project.solution && (
                  <div className="flex flex-col gap-2 p-4 sm:p-5 rounded-xl border border-primary/20 bg-primary/[0.03] dark:bg-primary/[0.05]">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-primary">
                      <Sparkles className="w-4 h-4" />
                      <span>The Solution</span>
                    </div>
                    <p className="text-[14px] leading-relaxed text-foreground/80 mt-1">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>

              {/* Key Features Grid */}
              {project.features && project.features.length > 0 && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Key Features & Capabilities</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3 p-3 sm:p-3.5 rounded-xl border border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors"
                      >
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-[13.5px] font-medium text-foreground/90 leading-snug">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Architecture & Engineering Notes */}
              {project.architecture && (
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Architecture & System Design</span>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-muted/15 p-4 sm:p-5 text-[14px] text-foreground/85 leading-relaxed font-mono text-xs sm:text-[13px]">
                    {project.architecture}
                  </div>
                </div>
              )}

              {/* Engineering Challenges */}
              {project.challenges && project.challenges.length > 0 && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    <span>Technical Challenges Overcome</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {project.challenges.map((challenge) => (
                      <div
                        key={challenge}
                        className="flex items-start gap-3 p-3 rounded-xl border border-border/50 bg-muted/10 text-[13.5px] text-muted-foreground leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                        <span>{challenge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Pills */}
              {project.techStack && project.techStack.length > 0 && (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                    <Code className="w-3.5 h-3.5" />
                    <span>Tech Stack & Tools</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-muted/40 hover:bg-muted text-foreground border border-border/50 rounded-lg text-xs font-mono font-medium transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </DrawerPopup>
      </Drawer>
    </>
  );
}
