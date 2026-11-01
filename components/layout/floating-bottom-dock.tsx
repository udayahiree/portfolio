"use client";

import {
  useRef,
  useState,
  useMemo,
  useSyncExternalStore,
  useLayoutEffect,
  useEffect,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { portfolioData } from "@/config/portfolio-data";
import { Document } from "reicon-react";
import { Verified } from "@/components/svgs/verified";
import { SoundToggle } from "@/components/common/sound-toggle";
import { ThemeToggle } from "@/components/common/theme-toggle";

const emptySubscribe = () => () => {};
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Calculates a continuous organic compound SVG path connecting:
 * Left Circle -> Bridge 1 (waist fillet) -> Middle Pill -> Bridge 2 (waist fillet) -> Right Pill
 * with C1 geometric continuity and zero internal seams.
 */
function generateOrganicDockPath({
  height = 44,
  gap = 7,
  midWidth = 170,
  rightWidth = 150,
  filletRadius = 8,
}: {
  height?: number;
  gap?: number;
  midWidth: number;
  rightWidth: number;
  filletRadius?: number;
}) {
  const H = height;
  const R = H / 2; // 22
  const xc = R; // Center of left circle

  // Bridge 1 waist geometry
  const D1 = 2 * R + gap;
  const halfD1 = D1 / 2;
  const hyp1 = R + filletRadius;
  const dy1 = Math.sqrt(Math.max(0, hyp1 * hyp1 - halfD1 * halfD1));
  const dx1 = R * (halfD1 / hyp1);
  const dY1 = R * (dy1 / hyp1);

  // Middle capsule centers
  const xm1 = xc + D1;
  const xm2 = xm1 + Math.max(0, midWidth - 2 * R);

  // Bridge 2 waist geometry
  const D2 = 2 * R + gap;
  const halfD2 = D2 / 2;
  const hyp2 = R + filletRadius;
  const dy2 = Math.sqrt(Math.max(0, hyp2 * hyp2 - halfD2 * halfD2));
  const dx2 = R * (halfD2 / hyp2);
  const dY2 = R * (dy2 / hyp2);

  // Right capsule centers
  const xr1 = xm2 + D2;
  const xr2 = xr1 + Math.max(0, rightWidth - 2 * R);
  const totalW = xr2 + R;

  const p = (n: number) => Number(n.toFixed(2));

  const d = [
    // 1. Left circle outer arc
    `M ${p(xc)} 0`,
    `A ${R} ${R} 0 0 0 0 ${R}`,
    `A ${R} ${R} 0 0 0 ${p(xc)} ${H}`,
    `A ${R} ${R} 0 0 0 ${p(xc + dx1)} ${p(R + dY1)}`,

    // 2. Bridge 1 bottom inward waist fillet
    `A ${filletRadius} ${filletRadius} 0 0 1 ${p(xm1 - dx1)} ${p(R + dY1)}`,

    // 3. Middle capsule bottom
    `A ${R} ${R} 0 0 0 ${p(xm1)} ${H}`,
    `L ${p(xm2)} ${H}`,
    `A ${R} ${R} 0 0 0 ${p(xm2 + dx2)} ${p(R + dY2)}`,

    // 4. Bridge 2 bottom inward waist fillet
    `A ${filletRadius} ${filletRadius} 0 0 1 ${p(xr1 - dx2)} ${p(R + dY2)}`,

    // 5. Right capsule bottom & outer right rounded cap
    `A ${R} ${R} 0 0 0 ${p(xr1)} ${H}`,
    `L ${p(xr2)} ${H}`,
    `A ${R} ${R} 0 0 0 ${p(xr2 + R)} ${R}`,
    `A ${R} ${R} 0 0 0 ${p(xr2)} 0`,

    // 6. Right capsule top
    `L ${p(xr1)} 0`,
    `A ${R} ${R} 0 0 0 ${p(xr1 - dx2)} ${p(R - dY2)}`,

    // 7. Bridge 2 top inward waist fillet
    `A ${filletRadius} ${filletRadius} 0 0 1 ${p(xm2 + dx2)} ${p(R - dY2)}`,

    // 8. Middle capsule top
    `A ${R} ${R} 0 0 0 ${p(xm2)} 0`,
    `L ${p(xm1)} 0`,
    `A ${R} ${R} 0 0 0 ${p(xm1 - dx1)} ${p(R - dY1)}`,

    // 9. Bridge 1 top inward waist fillet
    `A ${filletRadius} ${filletRadius} 0 0 1 ${p(xc + dx1)} ${p(R - dY1)}`,

    // 10. Left circle top back to start
    `A ${R} ${R} 0 0 0 ${p(xc)} 0`,
    "Z",
  ].join(" ");

  return { d, totalW };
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

  const midRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // Initial sensible default dimensions for instant SSR hydration without layout shifts
  const [dims, setDims] = useState({ midWidth: 168, rightWidth: 148 });

  useIsomorphicLayoutEffect(() => {
    if (!mounted) return;

    const measureDims = () => {
      if (midRef.current && rightRef.current) {
        const mw = Math.round(midRef.current.offsetWidth);
        const rw = Math.round(rightRef.current.offsetWidth);
        if (mw > 0 && rw > 0) {
          setDims((prev) =>
            prev.midWidth === mw && prev.rightWidth === rw
              ? prev
              : { midWidth: mw, rightWidth: rw }
          );
        }
      }
    };

    measureDims();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measureDims);
      if (midRef.current) ro.observe(midRef.current);
      if (rightRef.current) ro.observe(rightRef.current);
      return () => ro.disconnect();
    }
  }, [mounted]);

  const GAP = 7;
  const pathData = useMemo(() => {
    return generateOrganicDockPath({
      height: 44,
      gap: GAP,
      midWidth: dims.midWidth,
      rightWidth: dims.rightWidth,
      filletRadius: 8,
    });
  }, [dims.midWidth, dims.rightWidth]);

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
          className="fixed bottom-[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.5rem))] sm:bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto select-none max-w-[calc(100vw-1rem)]"
          role="navigation"
          aria-label="Floating bottom header dock"
        >
          {/* Main Organic Shell Container */}
          <div
            className="relative h-11 flex items-center filter drop-shadow-xl dark:drop-shadow-[0_16px_32px_rgba(0,0,0,0.65)]"
            style={{ width: pathData.totalW }}
          >
            {/* Unified Compound SVG Background with continuous C1 outer border */}
            <svg
              width={pathData.totalW}
              height={44}
              viewBox={`0 0 ${pathData.totalW} 44`}
              className="absolute inset-0 pointer-events-none overflow-visible -z-10"
              aria-hidden="true"
            >
              <path
                d={pathData.d}
                className="fill-background/95 dark:fill-zinc-950/95 stroke-border/80 dark:stroke-white/12 backdrop-blur-xl transition-colors duration-200"
                strokeWidth="1.2"
              />
            </svg>

            {/* Left Capsule Slot: Avatar Circle with Scroll-to-Top */}
            <div className="absolute left-0 top-0 w-11 h-11 flex items-center justify-center">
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
                    src={personal.avatar}
                    alt={personal.name}
                    fill
                    sizes="34px"
                    className="object-cover"
                  />
                </div>
                {/* Live Online Indicator Dot */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-background shadow-xs" />
              </button>
            </div>

            {/* Middle Capsule Slot: Transformed Header Identity & Status */}
            <div
              ref={midRef}
              className="absolute top-0 h-11 flex items-center px-2.5 sm:px-3.5 whitespace-nowrap"
              style={{ left: 44 + GAP }}
            >
              {/* Brand Handle */}
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="flex items-center gap-1 text-foreground hover:opacity-85 transition-opacity cursor-pointer group"
                title="GitHub @udayahire2"
              >
                <span className="font-mono text-[11px] sm:text-xs font-semibold leading-none flex items-center">
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors mr-0.5 font-normal">
                    @
                  </span>
                  udayahire2
                </span>
                <Verified className="w-3.5 h-3.5 text-primary shrink-0" />
              </a>

              {/* Delicate Vertical Divider (Hidden on small mobile) */}
              <span
                className="hidden sm:inline-block h-3.5 w-px bg-border/80 dark:bg-white/10 mx-2.5 select-none pointer-events-none"
                aria-hidden="true"
              />

              {/* Status / Role Tag (Hidden on small mobile to fit narrow screens) */}
              <div className="hidden sm:flex items-center gap-1.5 text-xs select-none">
                
                <span className="text-muted-foreground font-medium text-xs whitespace-nowrap">
                  {personal.title}
                </span>
              </div>
            </div>

            {/* Right Capsule Slot: Resume Action CTA + Audio & Theme Controls */}
            <div
              ref={rightRef}
              className="absolute top-0 h-11 flex items-center pl-2 pr-1.5 sm:pl-2.5 sm:pr-2 whitespace-nowrap gap-1 sm:gap-1.5"
              style={{ left: 44 + GAP + dims.midWidth + GAP }}
            >
              {/* Primary Action Button: Resume */}
             
              {/* Micro Hairline Divider */}
             
                <SoundToggle />
                <ThemeToggle />

              
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
