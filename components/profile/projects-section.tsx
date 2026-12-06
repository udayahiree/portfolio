"use client";

import { useState } from "react";
import {
  Link2,
  Code,
  Layers,
  ArrowUpRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { ProjectDrawer } from "@/components/profile/project-drawer";
import { ProjectPreviewStage } from "@/components/profile/project-preview";
import { portfolioData, type ProjectItem } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

function toDrawerProject(project: ProjectItem) {
  return {
    id: project.id,
    title: project.title,
    description: project.description,
    problem: project.problem || "",
    solution: project.solution || "",
    features: project.features || [],
    techStack: project.techStack || project.tags,
    architecture: project.architecture || "",
    challenges: project.challenges || [],
    date: project.date,
    status: project.status,
    demoUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    logo: project.logo,
  };
}

export function ProjectsSection({
  hideHeader = false,
}: {
  hideHeader?: boolean;
}) {
  const projects = portfolioData.projects.filter((p) => !p.hidden);
  const { playHover, playClick } = useUiSounds();
  const [viewMode, setViewMode] = useState<"showcase" | "list">("showcase");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex flex-col w-full"
    >
      {/* Header Row with View Switcher */}
      <div
        className={`flex items-center justify-between ${
          hideHeader ? "px-0 pb-4" : "px-4 sm:px-6 pt-2 pb-4"
        }`}
      >
        {!hideHeader ? (
          <div className="flex items-center gap-2">
            <h2
              id="projects-heading"
              className="font-semibold text-[15px] tracking-tight text-foreground"
            >
              Projects
            </h2>
            <span className="text-[11px] font-mono text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded-md">
              {projects.length}
            </span>
          </div>
        ) : (
          <span className="text-xs font-mono text-muted-foreground">
            {projects.length} selected works
          </span>
        )}

        <div
          role="group"
          aria-label="Project view mode"
          className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-muted/50 border border-border/50"
        >
          <button
            type="button"
            onClick={() => {
              playClick();
              setViewMode("list");
            }}
            onMouseEnter={playHover}
            aria-label="Compact list view"
            aria-pressed={viewMode === "list"}
            className={`p-1.5 rounded-md transition-[background-color,color,transform] duration-150 cursor-pointer active:scale-[0.95] ${
              viewMode === "list"
                ? "bg-background text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setViewMode("showcase");
            }}
            onMouseEnter={playHover}
            aria-label="Visual showcase view"
            aria-pressed={viewMode === "showcase"}
            className={`p-1.5 rounded-md transition-[background-color,color,transform] duration-150 cursor-pointer active:scale-[0.95] ${
              viewMode === "showcase"
                ? "bg-background text-foreground shadow-2xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={hideHeader ? "pb-8" : "px-4 sm:px-6 pb-10"}>
        {viewMode === "showcase" ? (
          <ul className="flex flex-col gap-9 list-none p-0 m-0">
            {projects.map((project) => {
              const drawerData = toDrawerProject(project);
              return (
                <li key={project.id}>
                  <article
                    itemScope
                    itemType="https://schema.org/SoftwareSourceCode"
                    className="flex flex-col gap-2.5 group"
                    onMouseEnter={playHover}
                  >
                  {/* Top Title + Year/Status Row */}
                  <div className="flex items-center justify-between gap-3">
                    <ProjectDrawer project={drawerData}>
                      <button
                        type="button"
                        onClick={playClick}
                        className="font-medium text-[15px] tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                      >
                        <span itemProp="name">{project.title}</span>
                        {project.status === "working" && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-mono">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            WIP
                          </span>
                        )}
                      </button>
                    </ProjectDrawer>

                    {project.date && (
                      <time className="text-muted-foreground font-mono text-xs tabular-nums">
                        {project.date}
                      </time>
                    )}
                  </div>

                  {/* Visual Stage Preview Card */}
                  <ProjectDrawer project={drawerData}>
                    <div
                      onClick={playClick}
                      className="w-full cursor-pointer active:scale-[0.992] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      aria-label={`Open case study for ${project.title}`}
                    >
                      <ProjectPreviewStage project={project} />
                    </div>
                  </ProjectDrawer>

                  {/* Concise Description + Quick Links */}
                  <div className="flex flex-col gap-2 pt-0.5">
                    <p
                      itemProp="description"
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {project.description}
                    </p>

                    <div className="flex items-center gap-4 text-xs pt-0.5 flex-wrap">
                      <ProjectDrawer project={drawerData}>
                        <button
                          type="button"
                          onClick={playClick}
                          onMouseEnter={playHover}
                          className="inline-flex items-center gap-1 font-medium text-foreground/85 hover:text-foreground transition-colors cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                          <span>Case study</span>
                        </button>
                      </ProjectDrawer>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Live demo of ${project.title}`}
                          onClick={playClick}
                          onMouseEnter={playHover}
                          className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Link2 className="w-3.5 h-3.5" />
                          <span>Live</span>
                          <ArrowUpRight className="w-3 h-3 opacity-60" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Source code for ${project.title}`}
                          onClick={playClick}
                          onMouseEnter={playHover}
                          className="inline-flex items-center gap-1 font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Code className="w-3.5 h-3.5" />
                          <span>Source</span>
                          <ArrowUpRight className="w-3 h-3 opacity-60" />
                        </a>
                      )}
                    </div>
                  </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="flex flex-col divide-y divide-border/40 list-none p-0 m-0">
            {projects.map((project) => {
              const drawerData = toDrawerProject(project);
              const Logo = project.logo;
              return (
                <li key={project.id} className="py-4 first:pt-1 last:pb-1">
                  <article
                    itemScope
                    itemType="https://schema.org/SoftwareSourceCode"
                    className="flex items-start justify-between gap-4 group"
                    onMouseEnter={playHover}
                  >
                  <div className="flex items-start gap-3 min-w-0">
                    <ProjectDrawer project={drawerData}>
                      <div
                        onClick={playClick}
                        className="w-8 h-8 rounded-lg bg-muted/40 border border-border/50 flex items-center justify-center shrink-0 mt-0.5 cursor-pointer hover:border-border transition-colors"
                      >
                        {Logo ? (
                          <Logo className="w-5 h-5 object-contain" />
                        ) : (
                          <Code className="w-4 h-4 text-primary" />
                        )}
                      </div>
                    </ProjectDrawer>

                    <div className="flex flex-col min-w-0">
                      <ProjectDrawer project={drawerData}>
                        <button
                          type="button"
                          onClick={playClick}
                          className="font-medium text-[15px] text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                        >
                          <span itemProp="name">{project.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-70 group-hover:opacity-100 transition-opacity" />
                        </button>
                      </ProjectDrawer>
                      <p
                        itemProp="description"
                        className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-2"
                      >
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono text-muted-foreground bg-muted/40 px-2 py-0.5 rounded border border-border/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    {project.date && (
                      <time className="text-muted-foreground font-mono text-xs tabular-nums">
                        {project.date}
                      </time>
                    )}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Live demo of ${project.title}`}
                          onClick={playClick}
                          className="hover:text-foreground transition-colors underline decoration-border underline-offset-4"
                        >
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Code repository for ${project.title}`}
                          onClick={playClick}
                          className="hover:text-foreground transition-colors underline decoration-border underline-offset-4"
                        >
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
