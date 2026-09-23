"use client";

import { useState } from "react";
import { Drawer, DrawerPopup, DrawerHeader, DrawerTitle, DrawerDescription, DrawerTrigger } from "@/components/ui/drawer";
import { X, ExternalLink, Code } from "lucide-react";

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
    demoUrl?: string;
    githubUrl?: string;
  };
}

export function ProjectDrawer({ children, project }: ProjectDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div onClick={() => setOpen(true)}>{children}</div>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerPopup className="max-h-[90vh] md:max-w-[700px] md:mx-auto border-t md:rounded-t-[10px]">
          <div className="flex flex-col h-full overflow-y-auto scrollbar-hide pb-10">
            <DrawerHeader className="relative text-left">
              <button 
                onClick={() => setOpen(false)} 
                className="absolute right-4 top-4 p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>
              <DrawerTitle className="text-2xl font-bold">{project.title}</DrawerTitle>
              <DrawerDescription className="text-base mt-2">{project.description}</DrawerDescription>
            </DrawerHeader>

            <div className="px-4 md:px-6 flex flex-col gap-8 mt-4">
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-muted hover:bg-muted/80 text-foreground border border-border/50 px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                    <Code className="w-4 h-4" /> Source Code
                  </a>
                )}
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">The Problem</h3>
                <p className="text-muted-foreground leading-relaxed text-[15px]">{project.problem}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">The Solution</h3>
                <p className="text-muted-foreground leading-relaxed text-[15px]">{project.solution}</p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Key Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground text-[15px] flex flex-col gap-1">
                  {project.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-muted/60 border border-border/40 rounded-md text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-2">Architecture Notes</h3>
                <p className="text-muted-foreground leading-relaxed text-[15px]">{project.architecture}</p>
              </div>
            </div>
          </div>
        </DrawerPopup>
      </Drawer>
    </>
  );
}
