"use client";

import React from "react";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { toast } from "@/components/ui/toast";
import { ArrowUpRight } from "kubai-icons-react";

export function Footer() {
  const { personal, socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    playClick();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(socials.email);
    }
    toast({
      message: "Email copied to clipboard!",
      description: socials.email,
      state: "success",
    });
  };

  return (
    <footer
      id="footer"
      className="w-full border-t border-border/40 px-4 sm:px-6 py-8 sm:py-10 pb-12 sm:pb-14 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground relative z-20"
    >
      {/* Left: Copyright & Hindi signature */}
      <div className="flex items-center gap-2">
        <span>© {new Date().getFullYear()}</span>
        <span className="font-medium text-foreground">{personal.name}</span>
        <span className="text-muted-foreground/40">/</span>
        <span className="font-hindi font-medium text-[13px] tracking-normal text-foreground/80">
          {personal.hindiName}
        </span>
      </div>

      {/* Right: Links */}
      <nav aria-label="Footer navigation" className="flex items-center gap-4 sm:gap-5 font-medium">
        <a
          href={socials.github}
          target="_blank"
          rel="noreferrer"
          onMouseEnter={playHover}
          onClick={playClick}
          className="hover:text-foreground transition-colors flex items-center gap-0.5"
        >
          <span>GitHub</span>
          <ArrowUpRight size={12} className="w-3 h-3 opacity-60" />
        </a>
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noreferrer"
          onMouseEnter={playHover}
          onClick={playClick}
          className="hover:text-foreground transition-colors flex items-center gap-0.5"
        >
          <span>LinkedIn</span>
          <ArrowUpRight size={12} className="w-3 h-3 opacity-60" />
        </a>
        <button
          onClick={handleCopyEmail}
          onMouseEnter={playHover}
          className="hover:text-foreground transition-colors cursor-pointer"
        >
          Email
        </button>
      </nav>
    </footer>
  );
}
