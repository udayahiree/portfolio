"use client";

import type { ComponentType, ReactNode } from "react";
import { Link2, Code, BookOpen, Layers, ArrowUpRight, GraduationCap } from "lucide-react";
import { ProjectDrawer } from "@/components/profile/project-drawer";
import { Footer } from "@/components/layout/footer";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export default function SinglePagePortfolio() {
  const { about, experiences, projects, education, skills } = portfolioData;
  const { playHover, playClick } = useUiSounds();
  const renderTimelineLogo = (Logo: ComponentType | undefined, fallback: ReactNode) => (
    <div className="w-7 h-7 rounded-lg bg-muted/60 flex items-center justify-center text-foreground/80 group-hover:text-foreground transition-colors overflow-hidden [&_svg]:h-5 [&_svg]:w-5 [&_svg]:max-h-5 [&_svg]:max-w-5 [&_svg]:shrink-0">
      {Logo ? <Logo /> : fallback}
    </div>
  );

  return (
    <div className="flex flex-col w-full flex-1">
      {/* Introduction / About */}
      <div id="about" className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">About Me</h2>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 py-4 border-b border-border/40 pb-10">
        <div className="flex flex-col gap-6 text-[15px] leading-relaxed text-foreground/90">
          {about.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          
          {about.highlights.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <h3 className="font-semibold text-[16px] tracking-tight text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      <div id="experience" className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Experience</h2>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative">
          {experiences.map((exp, idx) => (
            <div 
              key={idx} 
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Badge Container */}
              <div className="flex flex-col items-center flex-shrink-0 relative">
                {/* Modern Aesthetic Node with Layered Rings */}
                <div className="w-10 h-10 rounded-xl bg-background border border-border/80 shadow-xs flex items-center justify-center relative z-[1] transition-all duration-300 group-hover:border-foreground/30 group-hover:shadow-md group-hover:scale-105">
                  {renderTimelineLogo(
                    exp.logo,
                    <svg 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1.75" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-3.5 h-3.5"
                    >
                      <rect width="18" height="13" x="3" y="6" rx="2" />
                      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <path d="M3 11h18" />
                      <circle cx="12" cy="11" r="1" fill="currentColor" />
                    </svg>
                  )}
                </div>

                {/* Seamless Continuous Line */}
                {idx !== experiences.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-0.5 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
                  <h3 className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <span className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                    {exp.period}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-foreground/80 text-[14px] font-medium">
                    {exp.company}
                  </span>
                </div>
                
                {exp.description && (
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                    {exp.description}
                  </p>
                )}
                
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Section */}
      <div id="projects" className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Projects</h2>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative">
          {projects.map((project, idx) => (
            <div 
              key={project.id} 
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Badge Container */}
              <div className="flex flex-col items-center flex-shrink-0 relative">
                {/* Modern Aesthetic Node with Layered Rings */}
                <div className="w-10 h-10 rounded-xl bg-background border border-border/80 shadow-xs flex items-center justify-center relative z-[1] transition-all duration-300 group-hover:border-foreground/30 group-hover:shadow-md group-hover:scale-105">
                  {renderTimelineLogo(
                    project.logo,
                    project.id === "nmu-study-hub" ? (
                      <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                    ) : (
                      <Layers className="w-3.5 h-3.5 text-indigo-500" />
                    )
                  )}
                </div>

                {/* Seamless Continuous Line */}
                {idx !== projects.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-0.5 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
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
                      demoUrl: project.liveUrl || "#",
                      githubUrl: project.githubUrl || "#"
                    }}
                  >
                    <button 
                      onClick={playClick}
                      className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      {project.title}
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-all" />
                    </button>
                  </ProjectDrawer>
                  
                  {project.date && (
                    <span className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                      {project.date}
                    </span>
                  )}
                </div>

                {project.description && (
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                    {project.description}
                  </p>
                )}

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-4 mt-3 text-[13px] font-medium">
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors font-semibold" 
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Link2 className="w-3.5 h-3.5" /> Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-1.5 text-foreground/80 hover:text-foreground transition-colors font-semibold" 
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Code className="w-3.5 h-3.5" /> Source
                    </a>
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
                      demoUrl: project.liveUrl || "#",
                      githubUrl: project.githubUrl || "#"
                    }}
                  >
                    <button 
                      onClick={playClick}
                      className="text-muted-foreground hover:text-foreground transition-colors text-xs font-mono cursor-pointer underline underline-offset-4"
                    >
                      Case Study
                    </button>
                  </ProjectDrawer>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education Section */}
      <div id="education" className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Education</h2>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative">
          {education.map((edu, idx) => (
            <div 
              key={idx} 
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Badge Container */}
              <div className="flex flex-col items-center flex-shrink-0 relative">
                {/* Modern Aesthetic Node with Layered Rings */}
                <div className="w-10 h-10 rounded-xl bg-background border border-border/80 shadow-xs flex items-center justify-center relative z-[1] transition-all duration-300 group-hover:border-foreground/30 group-hover:shadow-md group-hover:scale-105">
                  {renderTimelineLogo(
                    edu.logo,
                    <GraduationCap className="w-4 h-4 text-emerald-500" />
                  )}
                </div>

                {/* Seamless Continuous Line */}
                {idx !== education.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-0.5 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
                  <h3 className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {edu.degree}
                  </h3>
                  <span className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                    {edu.period}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-foreground/80 text-[14px] font-medium">
                    {edu.institution}
                  </span>
                </div>
                
                {edu.description && (
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                    {edu.description}
                  </p>
                )}
                
                {edu.highlights && edu.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {edu.highlights.map((item) => (
                      <span 
                        key={item} 
                        className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                        onMouseEnter={playHover}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills Section */}
      <div id="skills" className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Skills & Tools</h2>
        </div>
      </div>
      
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col gap-5">
          <div className="text-[15px] leading-relaxed text-foreground/90 max-w-xl">
            My current tech stack and tools. I focus heavily on the frontend ecosystem, but I&apos;m comfortable working across the full stack when needed.
          </div>
          
          <div className="flex flex-col gap-5">
            {skills.map((group) => (
              <div key={group.category} className="flex flex-col gap-2.5">
                <h3 className="font-semibold text-[14px] tracking-tight text-foreground/80 font-mono uppercase">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-background border border-border/60 shadow-xs text-foreground rounded-lg text-[13px] font-medium hover:border-primary/50 hover:bg-muted/30 transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
