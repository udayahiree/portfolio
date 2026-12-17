"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { portfolioData } from "@/config/portfolio-data";
import { FileText as Document } from "lucide-react";
import { Verified } from "@/components/svgs/verified";
import { SoundToggle } from "@/components/common/sound-toggle";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { SnowDockToggle } from "@/components/common/snow-toggle";

const emptySubscribe = () => () => {};

/**
 * Organic fluid bridge neck that connects two adjacent capsules with C1 continuity,
 * covering the underlying rounded borders to eliminate seams without fragile layout math.
 */
function OrganicBridge() {
  return (
    <div
      className="-mx-1 relative z-20 pointer-events-none w-4 h-11 shrink-0 overflow-visible select-none"
      aria-hidden="true"
    >
      <svg
        width="16"
        height="44"
        viewBox="0 0 16 44"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        {/* Solid fill covering the underlying capsule circular borders */}
        <path
          d="M 0 9.35 C 3.5 14.32, 12.5 14.32, 16 9.35 L 16 34.65 C 12.5 29.68, 3.5 29.68, 0 34.65 Z"
          className="fill-background/95 dark:fill-zinc-950/95"
        />
        {/* Continuous top and bottom outer border contours meeting circle at exact tangent */}
        <path
          d="M 0 9.35 C 3.5 14.32, 12.5 14.32, 16 9.35"
          className="stroke-border/80 dark:stroke-white/12"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 0 34.65 C 3.5 29.68, 12.5 29.68, 16 34.65"
          className="stroke-border/80 dark:stroke-white/12"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function FloatingBottomDock() {
  const { isScrolled, isNearFooter, scrollToTop } = useScrollSpy();
  const { playClick, playHover } = useUiSounds();
  const { personal, socials, resume } = portfolioData;

  const showDock = isScrolled && !isNearFooter;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {showDock && (
        <motion.div
          key="floating-bottom-dock"
          initial={{ y: 50, opacity: 0, scale: 0.92, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ y: 50, opacity: 0, scale: 0.92, filter: "blur(6px)" }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 26,
            mass: 0.7,
          }}
          className="fixed bottom-[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.5rem))] sm:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto select-none max-w-[calc(100vw-1.5rem)]"
          role="navigation"
          aria-label="Floating bottom header dock"
        >
          {/* Main Organic Flex Island */}
          <div className="relative inline-flex items-center filter drop-shadow-xl dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            {/* Left Capsule: Avatar Circle with Scroll-to-Top */}
            <div className="relative z-10 w-11 h-11 rounded-full bg-background/95 dark:bg-zinc-950/95 border border-border/80 dark:border-white/12 flex items-center justify-center shrink-0">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  scrollToTop();
                }}
                onMouseEnter={playHover}
                title="Scroll to top"
                aria-label="Scroll to top"
                className="relative w-8.5 h-8.5 rounded-full p-0.5 flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 group shrink-0"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-muted border border-border/70 shadow-xs">
                  <Image
                    src="/profile.jpg"
                    alt={personal.name}
                    fill
                    sizes="34px"
                    draggable={false}
                    className="object-cover select-none"
                  />
                </div>
                {/* Live Online Indicator Dot */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-background shadow-xs" />
              </button>
            </div>

            {/* Seamless Fluid Bridge 1 */}
            <OrganicBridge />

            {/* Middle Capsule: Transformed Header Identity & Status */}
            <div className="relative z-10 h-11 px-3 sm:px-4 rounded-full bg-background/95 dark:bg-zinc-950/95 border border-border/80 dark:border-white/12 flex items-center whitespace-nowrap shrink-0">
              {/* Brand Handle */}
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="flex items-center gap-1 text-foreground hover:opacity-85 transition-opacity cursor-pointer group"
                title="GitHub @udayahiree"
              >
                <span className="font-mono text-xs sm:text-xs font-semibold leading-none flex items-center">
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors mr-0.5 font-normal">
                    @
                  </span>
                  udayahiree
                </span>
                <Verified className="w-3.5 h-3.5 text-primary shrink-0" />
              </a>

              {/* Delicate Vertical Divider */}
              <span
                className="inline-block h-3.5 w-px bg-border/80 dark:bg-white/10 mx-2 sm:mx-2.5 select-none pointer-events-none"
                aria-hidden="true"
              />

              {/* Status & Title Tag */}
              <div className="flex items-center gap-1.5 text-xs select-none">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                <span className="text-muted-foreground font-medium text-xs whitespace-nowrap hidden sm:inline">
                  {personal.title}
                </span>
                <span className="text-muted-foreground font-medium text-[11px] sm:hidden">
                  Active
                </span>
              </div>
            </div>

            {/* Seamless Fluid Bridge 2 */}
            <OrganicBridge />

            {/* Right Capsule: Resume Action CTA (Desktop) + Audio & Theme Controls */}
            <div className="relative z-10 h-11 px-2 sm:pl-3 sm:pr-2.5 rounded-full bg-background/95 dark:bg-zinc-950/95 border border-border/80 dark:border-white/12 flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0">
              {/* Primary Action Button: Resume (Hidden on mobile for compact responsive fit) */}
              <a
                href={resume.docsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/80 hover:bg-muted text-foreground font-medium text-xs transition-colors border border-border/70 dark:border-white/10 shadow-xs cursor-pointer group shrink-0"
              >
                <Document size={14} className="w-3.5 h-3.5 text-primary group-hover:scale-110 transition-transform" />
                <span>Resume</span>
              </a>

              {/* Micro Hairline Divider (Hidden on mobile when Resume is hidden) */}
              <span
                className="hidden sm:inline-block h-3.5 w-px bg-border/80 dark:bg-white/10 mx-0.5 select-none pointer-events-none"
                aria-hidden="true"
              />

              {/* Snow, Sound & Theme Toggles */}
              <div className="flex items-center -space-x-1 sm:space-x-0 text-foreground scale-95 sm:scale-100 origin-center">
                <SnowDockToggle />
                <SoundToggle />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
