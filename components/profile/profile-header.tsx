"use client";

import Image from "next/image";
import { portfolioData } from "@/config/portfolio-data";
import { Link as LinkIcon, Mail as Envelope, FileText as Document, Download } from "kubai-icons-react";
import { Button } from "../ui/button";
import { ThemeToggle } from "../common/theme-toggle";
import { SoundToggle } from "../common/sound-toggle";
import { toast } from "@/components/ui/toast";
import India from "../svgs/india";
import { Verified } from "../svgs/verified";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Calligraph } from "calligraph";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { motion } from "motion/react";

import { useState, useEffect } from "react";
import { SvgPhysicsBanner } from "./svg-physics-banner";

const isRemoteUrl = (src: unknown): boolean =>
  typeof src === "string" && src.startsWith("http");

export function ProfileHeader() {
  const { personal, socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();
  const { isScrolled } = useScrollSpy();

  // Fluid rotating titles for Calligraph animation
  const titles = [
    personal.title,
    "Frontend Developer",
    "Creative Technologist",
    "UI Systems Engineer",
  ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [titles.length]);

  return (
    <header
      role="banner"
      className="flex flex-col border-b border-border/40 pb-5"
    >
      {/* Top Bar (Sticky with smooth scroll collapse) */}
      <motion.div
        animate={
          isScrolled
            ? { y: -56, opacity: 0, pointerEvents: "none" }
            : { y: 0, opacity: 1, pointerEvents: "auto" }
        }
        transition={{ duration: 0.28, ease: "easeInOut" }}
        className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 py-3"
      >
        {/* First Div: Logo */}
        <div className="flex items-center">
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            aria-label="GitHub Profile @udayahire2"
            className="flex items-center gap-2 text-foreground hover:opacity-85 transition-opacity cursor-pointer group"
          >
            
            <div className="flex items-center gap-0.5 font-semibold text-sm sm:text-base leading-none">
              <span className="font-mono text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                @
              </span>
              <span className="font-mono">udayahire2</span>
              <Verified className="w-4 h-4 shrink-0 ml-0.5" />
            </div>
          </a>
        </div>

        {/* Second Div: Sound & Theme Toggles */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <SoundToggle />
          <ThemeToggle />
        </div>
      </motion.div>

      {/* Pure SVG Interactive Physics Banner */}
      <SvgPhysicsBanner />

      {/* Avatar & Actions Row */}
      <div className="px-4 sm:px-6 flex justify-between items-end relative z-10 -mt-10 sm:-mt-14 mb-3">
        <div className="p-0.5 bg-background rounded-full [corner-shape:squircle] transition-transform duration-300 shadow-sm relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 overflow-hidden border-2 border-background ring-1 ring-border/70">
          <Image
            src={personal.avatar}
            alt={personal.name}
            fill
            priority
            unoptimized={isRemoteUrl(personal.avatar)}
            sizes="(max-width: 640px) 80px, 112px"
            className="rounded-full [corner-shape:squircle] object-cover"
          />
        </div>

        <div className="flex items-center gap-2 pb-1">
          <Button
            variant="outline"
            size="sm"
            render={
              <a
                href={portfolioData.resume.docsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open Resume in Google Docs"
              />
            }
            className="h-9 px-3.5 gap-1.5 font-semibold text-xs sm:text-sm rounded-xl [corner-shape:squircle] border-border/80 hover:bg-muted/70 hover:text-foreground cursor-pointer transition-all shadow-2xs"
            onMouseEnter={playHover}
            onClick={playClick}
          >
            <Document size={16} className="w-4 h-4 text-primary" />
            <span>Resume</span>
          </Button>

          <TooltipProvider delay={200}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    render={
                      <a
                        href={portfolioData.resume.downloadUrl}
                        download="Uday_Ahire_Resume.pdf"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Download Resume PDF"
                        onClick={() => {
                          playClick();
                          toast({
                            message: "Downloading Resume",
                            description: "Uday_Ahire_Resume.pdf",
                            state: "success",
                          });
                        }}
                      />
                    }
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 rounded-xl [corner-shape:squircle] cursor-pointer hover:bg-muted/70 text-foreground shadow-2xs"
                    onMouseEnter={playHover}
                  >
                    <Download size={16} className="w-4 h-4 text-foreground/80" />
                  </Button>
                }
              />
              <TooltipContent side="bottom" sideOffset={8}>
                Download PDF
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 w-9 rounded-xl [corner-shape:squircle] cursor-pointer hover:bg-muted/70 shadow-2xs"
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      if (typeof navigator !== "undefined" && navigator.clipboard) {
                        navigator.clipboard.writeText(socials.email);
                      }
                      toast({
                        message: "Email copied to clipboard!",
                        description: socials.email,
                        state: "success",
                      });
                    }}
                    aria-label="Copy email address"
                  >
                    <Envelope size={16} className="w-4 h-4" />
                  </Button>
                }
              />
              <TooltipContent side="bottom" sideOffset={8}>
                Copy Email
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 sm:px-6 flex flex-col gap-3.5">
        <div>
          <h1 className="font-extrabold text-2xl sm:text-3xl tracking-tight text-foreground flex items-center gap-2">
            <Calligraph initial animation="smooth" stagger={0.03}>
              {personal.name}
            </Calligraph>
            <Verified className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0" />
          </h1>
          <div className="text-muted-foreground text-sm sm:text-base font-medium flex items-center gap-2 mt-1 min-h-[26px]">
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

        <p className="text-sm sm:text-[15px] leading-relaxed max-w-xl text-foreground/90">
          {personal.bio}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500 pt-1">
          <address className="not-italic flex items-center gap-1.5">
            <div
              className="w-[18px] h-[18px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
              aria-hidden="true"
            >
              <India />
            </div>
            <span className="font-medium text-foreground/80">
              {personal.location}
            </span>
          </address>
          <div className="flex items-center gap-1.5">
            <LinkIcon
              size={16}
              className="w-4 h-4 text-muted-foreground"
              aria-hidden="true"
            />
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 hover:underline"
              aria-label={`GitHub profile: ${socials.github}`}
              onMouseEnter={playHover}
              onClick={playClick}
            >
              {socials.github.replace("https://", "")}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
