"use client";

import React from "react";
import Image from "next/image";
import { Envelope } from "reicon-react";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

const isRemoteUrl = (src: unknown): boolean =>
  typeof src === "string" && src.startsWith("http");

export function Footer() {
  const { personal, socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  return (
    <footer id="footer" className="w-full flex flex-col">
      {/* Standard Section Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 className="font-mono font-medium text-lg tracking-tight text-foreground/90">Contact & Links</h2>
        </div>
      </div>

      {/* 19:6 Cinematic Canvas Banner */}
      <div className="relative w-full aspect-[19/6] min-h-[200px] max-h-[300px] overflow-hidden flex flex-col justify-between p-5 sm:p-7 md:p-8 select-none">
        {/* Background Image & Fine Masking */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image 
            src={personal.footerBannerImage || personal.bannerImage} 
            alt="Footer Background" 
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            unoptimized={isRemoteUrl(personal.footerBannerImage || personal.bannerImage)}
            className="object-cover object-center" 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 mix-blend-overlay" />
          
          {/* Subtle Contrast Scrim to ensure crisp typography over any image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/30 pointer-events-none z-[1]" />
          
          {/* Top Mask */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background to-transparent pointer-events-none z-[1]" />
          
          {/* Left & Right Masking */}
          <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-background via-background/60 to-transparent pointer-events-none z-[1]" />
          <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-background via-background/60 to-transparent pointer-events-none z-[1]" />
        </div>

        {/* Top bar inside canvas */}
    

        {/* Minimal Center Action Row */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 my-auto">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-base sm:text-lg font-semibold tracking-tight text-footer-foreground drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
              Let&apos;s talk design & code.
            </h3>
            <p className="text-xs text-footer-muted font-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              Open for design systems & frontend engineering.
            </p>
          </div>

          <a 
            href={`mailto:${socials.email}`}
            onMouseEnter={playHover}
            onClick={playClick}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-footer-cta-bg text-footer-cta-foreground text-xs font-semibold hover:opacity-90 active:scale-95 transition-all shadow-2xs w-fit cursor-pointer"
          >
            <Envelope className="w-3.5 h-3.5" />
            <span>Get in touch</span>
          </a>
        </div>

        {/* Bottom Bar: Links & Hindi signature */}
        <div className="relative z-10 pt-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4 sm:gap-5 font-medium text-[12px] text-footer-muted">
            <a 
              href={socials.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              onMouseEnter={playHover} 
              onClick={playClick} 
              className="hover:text-footer-foreground transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
            >
              LinkedIn
            </a>
            <a 
              href={socials.github} 
              target="_blank" 
              rel="noreferrer" 
              onMouseEnter={playHover} 
              onClick={playClick} 
              className="hover:text-footer-foreground transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
            >
              GitHub
            </a>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-footer-subtle drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            <span>© {new Date().getFullYear()}</span>
            <span className="opacity-40">/</span>
            <span className="font-sans font-bold tracking-widest text-footer-foreground">
              {personal.hindiName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
