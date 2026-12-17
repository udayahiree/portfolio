"use client";

import React, { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { useSnowTheme } from "@/context/snow-theme-context";
import { toast } from "@/components/ui/toast";
import { ArrowUpRight } from "lucide-react";
import DitherWaveBackground from "@/components/pixel-perfect/dither-wave-background";

const emptySubscribe = () => () => {};

function AmbientDitherHorizon() {
  const { resolvedTheme } = useTheme();
  const { snowEnabled } = useSnowTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";
  const paperColor = snowEnabled
    ? isDark
      ? "#0c1322"
      : "#eef4fb"
    : isDark
      ? "#0d0e12"
      : "#fcfcfc";
  const inkColor = snowEnabled
    ? isDark
      ? "#2a5699"
      : "#7eb3e8"
    : isDark
      ? "#1e3a8a"
      : "#93c5fd";

  return (
    <div
      className="relative w-full h-40 sm:h-48 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Interactive Bayer-8 WebGL Dither Wave */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_42%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.45)_42%,black_100%)]">
        {mounted ? (
          <DitherWaveBackground
            key={`${isDark ? "footer-dark" : "footer-light"}-${snowEnabled ? "snow" : "base"}`}
            color={inkColor}
            paperColor={paperColor}
            pixelSize={2.5}
            density={0.62}
            speed={0.85}
            interactive={true}
            className="w-full h-full opacity-80 dark:opacity-75"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-transparent to-muted/40" />
        )}
      </div>

      {/* Top fade blending seamlessly into page background */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background via-background/70 to-transparent pointer-events-none z-10" />

      {/* Subtle centered colophon mark */}
      <div
        className={`absolute inset-x-0 z-20 flex items-center justify-center pointer-events-none transition-[bottom] duration-300 ${
          snowEnabled ? "bottom-12 sm:bottom-14" : "bottom-4"
        }`}
      >
        <span className="px-3 py-1 rounded-full bg-background/75 dark:bg-zinc-950/75 backdrop-blur-md border border-border/50 text-[11px] font-mono text-muted-foreground tracking-wide shadow-2xs">
          Crafted by human · {new Date().getFullYear()}
        </span>
      </div>
    </div>
  );
}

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
    <footer id="footer" className="w-full relative z-20 mt-auto">
      <div className="border-t border-border/40 px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        {/* Left: Copyright & Hindi signature */}
        <div className="flex items-center gap-2">
          <span>© {new Date().getFullYear()}</span>
          <span className="font-medium text-foreground">{personal.name}</span>
          <span className="text-muted-foreground/40">/</span>
          <span className="font-hindi font-medium text-[13px] tracking-normal text-foreground/80">
            {personal.hindiName}
          </span>
          <span className="hidden sm:inline text-muted-foreground/40">·</span>
          <span className="hidden sm:inline text-muted-foreground">
            All rights reserved.
          </span>
        </div>

        {/* Right: Links */}
        <nav
          aria-label="Footer navigation"
          className="flex items-center gap-4 sm:gap-5 font-medium"
        >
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
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={playHover}
            className="hover:text-foreground transition-colors cursor-pointer"
          >
            Email
          </button>
        </nav>
      </div>

      {/* Interactive Dithered Wave Horizon */}
      <AmbientDitherHorizon />
    </footer>
  );
}
