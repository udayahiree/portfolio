"use client";

import React from "react";
import { Mail } from "lucide-react";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function Footer() {
  const { personal, socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  return (
    <footer className="w-full flex flex-col">
      {/* Standard Section Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Contact & Links</h2>
        </div>
      </div>

      {/* 19:6 Cinematic Canvas Banner */}
      <div className="relative w-full aspect-[19/6] min-h-[230px] max-h-[300px] overflow-hidden flex flex-col justify-between p-5 sm:p-7 md:p-8 select-none">
        {/* Background Image & Fine Masking */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src={personal.bannerImage} 
            alt="Footer Background" 
            className="w-full h-full object-cover object-center" 
          />
          {/* Top fade mask from background into mid */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px]" />
          {/* Bottom vignette */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        </div>

        {/* Top bar inside canvas */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[12px] font-mono uppercase tracking-wider text-muted-foreground">
              {personal.availabilityText}
            </span>
          </div>

          <span className="font-mono text-[11px] text-muted-foreground/70 hidden sm:inline">
            {personal.coordinates} · {personal.location.split(",")[0]}
          </span>
        </div>

        {/* Center / Action Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Let&apos;s talk design & code.
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-sm">
              Open for design systems, frontend engineering, or freelance collaboration.
            </p>
          </div>

          <a 
            href={`mailto:${socials.email}`}
            onMouseEnter={playHover}
            onClick={playClick}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-sm w-fit cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Drop a line</span>
          </a>
        </div>

        {/* Bottom Bar: Links & Hindi signature */}
        <div className="relative z-10 pt-3 border-t border-border/25 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4 sm:gap-6 font-medium">
            <a 
              href={socials.twitter} 
              target="_blank" 
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-foreground transition-colors"
            >
              Twitter
            </a>
            <a 
              href={socials.linkedin} 
              target="_blank" 
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href={socials.github} 
              target="_blank" 
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span>© {new Date().getFullYear()}</span>
            <span className="text-border">/</span>
            <span className="font-sans font-bold tracking-widest text-foreground/80">
              {personal.hindiName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
