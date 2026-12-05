"use client";

import { useState } from "react";
import {
  Drawer,
  DrawerPopup,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { X, ArrowUpRight, Code } from "lucide-react";
import {
  ProjectStatusBadge,
  type ProjectStatus,
} from "@/components/profile/project-status-badge";
import { useUiSounds } from "@/hooks/use-ui-sounds";

interface ProjectDrawerProps {
  children: React.ReactNode;
  project: {
    id?: string;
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
    logo?: React.ComponentType<{ className?: string }>;
    demoUrl?: string;
    githubUrl?: string;
  };
}

export function ProjectDrawer({ children, project }: ProjectDrawerProps) {
  const [open, setOpen] = useState(false);
  const { playClick, playHover } = useUiSounds();
  const Logo = project.logo;

  return (
    <>
      <div onClick={() => setOpen(true)} className="inline-block cursor-pointer">
        {children}
      </div>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerPopup className="max-h-[90vh] flex flex-col overflow-hidden md:max-w-[680px] md:mx-auto border-t border-border/70 md:rounded-t-2xl shadow-2xl bg-background">
          {/* Mobile Drag Indicator */}
          <div className="w-10 h-1 bg-muted-foreground/25 rounded-full mx-auto mt-3 mb-1 sm:hidden shrink-0" />

          <div
            data-lenis-prevent
            className="flex flex-col flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-hide pb-10"
          >
            {/* Editorial Header */}
            <DrawerHeader className="relative text-left px-5 sm:px-8 pt-5 sm:pt-7 pb-6 border-b border-border/40">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setOpen(false);
                }}
                onMouseEnter={playHover}
                aria-label="Close dialog"
                className="absolute right-4 sm:right-6 top-5 sm:top-6 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 active:scale-[0.95] transition-[background-color,color,transform] duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 pr-10 flex-wrap">
                {Logo ? (
                  <Logo className="w-7 h-7 object-contain shrink-0" />
                ) : (
                  <Code className="w-5 h-5 text-muted-foreground shrink-0" />
                )}
                <DrawerTitle className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                  {project.title}
                </DrawerTitle>
                {project.status && (
                  <ProjectStatusBadge status={project.status} size="sm" />
                )}
                {project.date && (
                  <span className="text-xs font-mono text-muted-foreground tabular-nums">
                    {project.date}
                  </span>
                )}
              </div>

              <DrawerDescription className="text-sm sm:text-[15px] mt-3 text-muted-foreground leading-relaxed max-w-xl">
                {project.description}
              </DrawerDescription>

              {/* Action Links */}
              {(project.demoUrl || project.githubUrl) && (
                <div className="flex items-center gap-2.5 mt-4 flex-wrap">
                  {project.demoUrl && project.demoUrl !== "#" && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground text-background text-xs font-medium hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] duration-150"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/70 bg-muted/40 hover:bg-muted text-foreground text-xs font-medium active:scale-[0.97] transition-[background-color,transform] duration-150"
                    >
                      <Code className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>Source Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                    </a>
                  )}
                </div>
              )}
            </DrawerHeader>

            {/* Editorial Case Study Body */}
            <div className="px-5 sm:px-8 flex flex-col divide-y divide-border/40">
              {/* Problem & Approach */}
              {(project.problem || project.solution) && (
                <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.problem && (
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Problem
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {project.problem}
                      </p>
                    </div>
                  )}
                  {project.solution && (
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Approach
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {project.solution}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Highlights / Capabilities */}
              {project.features && project.features.length > 0 && (
                <div className="py-6 flex flex-col gap-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 list-none p-0">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Architecture & Technical Notes */}
              {(project.architecture ||
                (project.challenges && project.challenges.length > 0)) && (
                <div className="py-6 flex flex-col gap-4">
                  {project.architecture && (
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Architecture
                      </h3>
                      <p className="text-sm leading-relaxed text-foreground/85">
                        {project.architecture}
                      </p>
                    </div>
                  )}

                  {project.challenges && project.challenges.length > 0 && (
                    <div className="flex flex-col gap-2 pt-1">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        Engineering Notes
                      </h3>
                      <ul className="flex flex-col gap-1.5 list-none p-0">
                        {project.challenges.map((challenge) => (
                          <li
                            key={challenge}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="text-border select-none">—</span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Stack */}
              {project.techStack && project.techStack.length > 0 && (
                <div className="py-6 flex flex-col gap-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-muted/40 text-foreground/85 border border-border/50 rounded-md text-xs font-mono"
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
