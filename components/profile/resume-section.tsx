"use client";

import { useState } from "react";
import {
  Document,
  ChevronDown,
  ChevronUp,
  Download,
  ArrowUpRight,
  Layers,
} from "reicon-react";
import { Button } from "@/components/ui/button";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { ResumeDrawer } from "./resume-drawer";

export function ResumeSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { playClick, playHover } = useUiSounds();

  const handleToggleResume = () => {
    playClick();
    setIsExpanded((prev) => !prev);
  };

  return (
    <section id="resume" aria-labelledby="resume-heading" className="flex flex-col w-full">
      {/* Section Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="resume-heading" className="font-mono font-medium text-lg tracking-tight text-foreground/90">
            Resume
          </h2>
        </div>
      </div>

      {/* Main Section Content matching timeline stream theme */}
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative">
          <article 
            className="flex gap-4 sm:gap-5 relative group pb-1"
            onMouseEnter={playHover}
          >
            {/* Timeline Connector & Badge Container */}
            <div className="flex flex-col items-center flex-shrink-0 relative" aria-hidden="true">
              <Button
                variant="secondary"
                size="icon"
                onClick={handleToggleResume}
                aria-label="Toggle resume PDF preview"
                className="w-10 h-10 rounded-xl relative z-[1] flex items-center justify-center p-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-2xs overflow-hidden"
              >
                <Document className="w-5 h-5 text-primary" />
              </Button>

              {/* Seamless Continuous Line */}
              {isExpanded && (
                <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
              )}
            </div>

            {/* Content Block */}
            <div className="flex flex-col pt-0.5 w-full pb-1">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
                <button
                  onClick={handleToggleResume}
                  className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <span>Uday Ahire — Resume.pdf</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-all opacity-80" aria-hidden="true" />
                </button>

                <span className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                  PDF Format
                </span>
              </div>

              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-foreground/80 text-[14px] font-medium">
                  Design Engineer & Frontend Developer
                </span>
              </div>

              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                Official curriculum vitae covering frontend architecture, UI systems, work experience at Ajalkar Infotech, and key production projects.
              </p>

              {/* Tech Stack Pills */}
              <ul aria-label="Core proficiencies" className="flex flex-wrap gap-1.5 mt-3 list-none p-0">
                {["React", "Next.js", "TypeScript", "Tailwind CSS", "UI Systems", "Framer Motion", "GSAP"].map((tag) => (
                  <li
                    key={tag}
                    className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                    onMouseEnter={playHover}
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {/* Action Links & Button called "Resume" */}
              <div className="flex items-center gap-3.5 mt-3.5 flex-wrap">
                {/* The Primary Button called "Resume" */}
                <Button
                  size="sm"
                  onClick={handleToggleResume}
                  onMouseEnter={playHover}
                  aria-expanded={isExpanded}
                  className="h-8 px-3.5 text-xs font-semibold gap-1.5 rounded-full cursor-pointer transition-transform active:scale-95 shadow-2xs"
                >
                  <Document className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 ml-0.5 opacity-80" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 ml-0.5 opacity-80" aria-hidden="true" />
                  )}
                </Button>

                <Button
                  variant="link"
                  size="sm"
                  render={<a href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="Open resume PDF in new tab" />}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="h-auto p-0 text-xs font-medium gap-1 text-muted-foreground hover:text-primary cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open PDF</span>
                </Button>

                <Button
                  variant="link"
                  size="sm"
                  render={<a href="/resume.pdf" download="Uday_Ahire_Resume.pdf" aria-label="Download Uday Ahire resume PDF" />}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="h-auto p-0 text-xs font-medium gap-1 text-muted-foreground hover:text-primary cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </Button>

                <Button
                  variant="link"
                  size="sm"
                  onClick={() => {
                    playClick();
                    setDrawerOpen(true);
                  }}
                  onMouseEnter={playHover}
                  aria-label="Open resume in full sheet modal"
                  className="h-auto p-0 text-xs font-medium gap-1 text-muted-foreground hover:text-primary cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full Sheet</span>
                </Button>
              </div>
            </div>
          </article>

          {/* When user clicks "Resume", show the PDF form! */}
          {isExpanded && (
            <div className="mt-5 pt-5 border-t border-border/40 flex flex-col gap-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-mono">resume.pdf</span>
                <div className="flex items-center gap-3">
                  <a 
                    href="/resume.pdf" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-primary flex items-center gap-1 font-medium text-foreground/80"
                  >
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" /> New Tab
                  </a>
                  <a 
                    href="/resume.pdf" 
                    download="Uday_Ahire_Resume.pdf" 
                    className="hover:text-primary flex items-center gap-1 font-medium text-foreground/80"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" /> Download
                  </a>
                </div>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="w-full h-[600px] sm:h-[720px] rounded-xl overflow-hidden border border-border/60 bg-muted/15 shadow-xs relative">
                <iframe
                  src="/resume.pdf#view=FitH"
                  title="Uday Ahire Resume PDF Document"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Standalone Drawer when requested */}
      <ResumeDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </section>
  );
}
