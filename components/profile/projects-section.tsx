"use client";

import { Link2, Code, BookOpen, Layers, ArrowUpRight } from "reicon-react";
import { ProjectDrawer } from "@/components/profile/project-drawer";
import { ProjectStatusBadge } from "@/components/profile/project-status-badge";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex flex-col w-full">
      {/* Projects Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="projects-heading" className="font-mono font-medium text-lg tracking-tight text-foreground/90">
            Projects
          </h2>
        </div>
      </div>

      {/* Projects Content */}
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative" role="list">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              role="listitem"
              itemScope
              itemType="https://schema.org/SoftwareSourceCode"
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Logo */}
              <div className="flex flex-col items-center flex-shrink-0 relative" aria-hidden="true">
                <ProjectDrawer
                  project={{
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
                    logo: project.logo,
                    demoUrl: project.liveUrl || "#",
                    githubUrl: project.githubUrl || "#",
                  }}
                >
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={playClick}
                    aria-label={`Open details for ${project.title}`}
                    className="w-10 h-10 rounded-xl relative z-[1] flex items-center justify-center p-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-2xs overflow-hidden [&_svg]:size-auto [&_svg]:max-w-full [&_svg]:max-h-full [&_img]:object-contain"
                  >
                    {project.logo ? (
                      <project.logo />
                    ) : project.id === "nmu-study-hub" ? (
                      <BookOpen className="w-5 h-5 text-blue-500" />
                    ) : (
                      <Layers className="w-5 h-5 text-indigo-500" />
                    )}
                  </Button>
                </ProjectDrawer>

                {/* Seamless Continuous Line */}
                {idx !== projects.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-1 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1.5 sm:gap-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <ProjectDrawer
                      project={{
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
                        logo: project.logo,
                        demoUrl: project.liveUrl || "#",
                        githubUrl: project.githubUrl || "#",
                      }}
                    >
                      <button
                        onClick={playClick}
                        className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                      >
                        <span itemProp="name">{project.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-all opacity-80 group-hover:opacity-100" aria-hidden="true" />
                      </button>
                    </ProjectDrawer>

                    {project.status && (
                      <ProjectStatusBadge status={project.status} />
                    )}
                  </div>

                  {project.date && (
                    <time className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                      {project.date}
                    </time>
                  )}
                </div>

                {project.description && (
                  <p itemProp="description" className="mt-2 text-[14px] sm:text-[14.5px] leading-relaxed text-muted-foreground/90 max-w-xl">
                    {project.description}
                  </p>
                )}

                {/* Tech Stack Pills */}
                <ul aria-label={`Tech stack for ${project.title}`} className="flex flex-wrap gap-1.5 mt-3 list-none p-0">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-muted/30 hover:bg-muted/60 text-muted-foreground hover:text-foreground px-2.5 py-0.5 rounded-md border border-border/40 text-[11.5px] font-mono font-medium transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {/* Action Links */}
                <div className="flex items-center gap-3.5 mt-3 flex-wrap">
                  {project.liveUrl && (
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-xs font-semibold gap-1.5 text-primary hover:text-primary/80"
                      render={<a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`View live demo for ${project.title}`} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" /> Live Demo
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-xs font-medium gap-1.5 text-muted-foreground hover:text-primary"
                      render={<a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View source code of ${project.title} on GitHub`} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Code className="w-3.5 h-3.5" aria-hidden="true" /> Source
                    </Button>
                  )}
                  <ProjectDrawer
                    project={{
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
                      logo: project.logo,
                      demoUrl: project.liveUrl || "#",
                      githubUrl: project.githubUrl || "#",
                    }}
                  >
                    <Button
                      variant="link"
                      size="sm"
                      onClick={playClick}
                      onMouseEnter={playHover}
                      aria-label={`Read case study for ${project.title}`}
                      className="h-auto p-0 text-xs font-medium gap-1.5 text-muted-foreground hover:text-primary cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Case Study</span>
                    </Button>
                  </ProjectDrawer>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
