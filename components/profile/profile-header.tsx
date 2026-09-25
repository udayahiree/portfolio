"use client";

import Image from "next/image";
import { portfolioData } from "@/config/portfolio-data";
import { MapPin, Link as LinkIcon, Mail } from "lucide-react";
import { Button } from "../ui/button";
import { ThemeToggle } from "../common/theme-toggle";
import India from "../svgs/india";
import { Verified } from "../svgs/verified";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Calligraph } from "calligraph";
import { useUiSounds } from "@/hooks/use-ui-sounds";

import { useState, useEffect } from "react";

const isRemoteUrl = (src: unknown): boolean =>
  typeof src === "string" && src.startsWith("http");

export function ProfileHeader() {
  const { personal, socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  // Fluid rotating titles for Calligraph animation
  const titles = [
    personal.title,
    "Frontend Developer",
    "Creative Technologist",
    "UI Systems Engineer"
  ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [titles.length]);

  return (
    <div className="flex flex-col border-b border-border/40 pb-5">
      {/* Top Bar (Sticky) */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 py-3">
        {/* First Div: Logo */}
        <div className="flex items-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            aria-label="GitHub Profile @udayahire2"
            className="text-lg leading-5 flex items-center gap-1 font-semibold text-foreground hover:opacity-85 transition-opacity cursor-pointer group"
          >
            <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors font-medium">@</span>
            <span className="tracking-tight font-mono">udayahire2</span>
            <Verified className="w-4.5 h-4.5 shrink-0 ml-0.5" />
          </a>
        </div>
        
        {/* Second Div: Navigation + Toggle Icon */}
        <div className="flex items-center gap-3 sm:gap-4">
          <nav className="flex items-center gap-4 text-[14px] font-medium text-muted-foreground">
            <a 
              href="https://udayui.vercel.app" 
              target="_blank" 
              rel="noreferrer" 
              onMouseEnter={playHover} 
              onClick={playClick} 
              className="hover:text-foreground transition-colors"
            >
              UdayUI
            </a>
            <a 
              href={socials.framerCommunity || "https://www.framer.com/@udayahire2/"} 
              target="_blank" 
              rel="noreferrer" 
              onMouseEnter={playHover} 
              onClick={playClick} 
              className="hover:text-foreground transition-colors"
            >
              Design
            </a>
          </nav>
          <div className="h-4 w-px bg-border/60 mx-1"></div>
          <ThemeToggle />
        </div>
      </div>

      {/* Cover Image */}
      <div className="h-32 sm:h-44 md:h-48 w-full bg-background relative overflow-hidden">
        <Image 
          src={personal.bannerImage} 
          alt="Profile Cover Banner" 
          fill
          priority
          unoptimized={isRemoteUrl(personal.bannerImage)}
          sizes="(max-width: 768px) 100vw, 672px"
          className="object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 mix-blend-overlay" />
        
        {/* Top Mask */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background to-transparent pointer-events-none z-[1]" />

        {/* Bottom Mask */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent pointer-events-none z-[1]" />
        
        {/* Left & Right Masking */}
        <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-background via-background/60 to-transparent pointer-events-none z-[1]" />
        <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-background via-background/60 to-transparent pointer-events-none z-[1]" />
      </div>

      {/* Avatar & Actions Row */}
      <div className="px-4 sm:px-6 flex justify-between items-end relative z-10 -mt-12 sm:-mt-16 mb-3">
        <div className="p-1 bg-background rounded-full hover:scale-105 transition-transform duration-300 shadow-sm relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 overflow-hidden border-4 border-background">
          <Image 
            src={personal.avatar} 
            alt={personal.name} 
            fill
            priority
            unoptimized={isRemoteUrl(personal.avatar)}
            sizes="(max-width: 640px) 96px, 128px"
            className="rounded-full object-cover" 
          />
        </div>
        
        <div className="flex items-center gap-2 pb-1">
          <TooltipProvider delay={200}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    render={<a href={`mailto:${socials.email}`} aria-label="Send email" />}
                    variant="outline"
                    size="icon"
                    className="h-9 w-9"
                    onMouseEnter={playHover}
                    onClick={playClick}
                  >
                    <Mail className="w-4 h-4" />
                  </Button>
                }
              />
              <TooltipContent side="bottom" sideOffset={8}>Contact Me</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 sm:px-6 flex flex-col gap-3.5">
        <div>
          <h2 className="font-extrabold text-xl md:text-2xl flex items-center gap-1.5">
            <Calligraph initial animation="smooth" stagger={0.03}>
              {personal.name}
            </Calligraph>
            <Verified className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
          </h2>
          <div className="text-muted-foreground text-sm md:text-base font-medium flex items-center gap-2 mt-0.5 min-h-[26px]">
            <span 
              className="text-foreground/90 cursor-pointer select-none hover:opacity-80 transition-opacity flex items-center gap-1.5"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setTitleIndex((prev) => (prev + 1) % titles.length);
              }}
              title="Click to cycle title"
            >
              <Calligraph initial animation="smooth" stagger={0.02}>
                {titles[titleIndex]}
              </Calligraph>
            </span>
          </div>
        </div>

        <div className="text-[15px] leading-relaxed max-w-xl text-foreground/90">
          {personal.bio}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500 pt-1">
          <div className="flex items-center gap-1.5">
            <div className="w-[18px] h-[18px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">
              <India />
            </div>
            <span className="font-medium text-foreground/80">{personal.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <LinkIcon className="w-4 h-4 text-muted-foreground" />
            <a 
              href={socials.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-blue-500 hover:underline"
              onMouseEnter={playHover}
              onClick={playClick}
            >
              {socials.github.replace("https://", "")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
