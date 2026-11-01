"use client";

import { useState, useCallback, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { useUiSounds } from "@/hooks/use-ui-sounds";

interface SpiderCornerProps {
  className?: string;
}

type SpiderStatus = "hanging" | "falling" | "landed" | "scurrying";

const emptySubscribe = () => () => {};

export function SpiderCorner({ className }: SpiderCornerProps) {
  const [status, setStatus] = useState<SpiderStatus>("hanging");
  const [fallCoords, setFallCoords] = useState<{
    startX: number;
    startY: number;
    targetY: number;
  }>({
    startX: 0,
    startY: 0,
    targetY: 0,
  });

  const spiderContainerRef = useRef<SVGGElement | null>(null);
  const resetTimerRef = useRef<NodeJS.Timeout | null>(null);
  const { playClick, playHover } = useUiSounds();
  const prefersReducedMotion = useReducedMotion();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Web and thread geometry in 320x360 coordinate system
  const hubX = 228;
  const hubY = 62;
  const restingLength = 52;

  const handleScurryAndReset = useCallback(() => {
    setStatus("scurrying");
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    // Scurry away then reset web so the easter egg is reusable
    setTimeout(() => {
      setStatus("hanging");
    }, 900);
  }, []);

  // Trigger web snapping and realistic gravity drop to bottom of screen
  const handleSnapAndFall = useCallback(() => {
    if (status !== "hanging") return;

    playClick();

    // Read exact viewport coordinates of spider at instant of click
    if (spiderContainerRef.current) {
      const rect = spiderContainerRef.current.getBoundingClientRect();
      const currentX = rect.left + rect.width / 2;
      const currentY = rect.top + rect.height / 2;
      // Drop to bottom of screen (0% / 30px margin)
      const targetBottom = window.innerHeight - 30;

      setFallCoords({
        startX: currentX,
        startY: currentY,
        targetY: Math.max(120, targetBottom - currentY),
      });
    }

    setStatus("falling");

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);

    // After falling with gravity (~950ms), transition to landed state
    setTimeout(() => {
      setStatus("landed");

      // Auto-scurry and reconstruct web after 5s
      resetTimerRef.current = setTimeout(() => {
        handleScurryAndReset();
      }, 5000);
    }, 950);
  }, [status, playClick, handleScurryAndReset]);

  if (!mounted) return null;

  const isBroken = status !== "hanging";

  return (
    <>
      {/* =========================================================
          CORNER WEB CONTAINER (Top-Right)
          ========================================================= */}
      <div
        className={`absolute top-0 right-0 z-40 pointer-events-none select-none overflow-visible ${className || ""}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 360"
          className="w-[200px] h-[225px] sm:w-[250px] sm:h-[281px] md:w-[300px] md:h-[338px] overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* =========================================================
              COBWEB - Completely Static Top Web (Never Moves)
              ========================================================= */}
          <g>
            {/* Structural Spokes Radiating from Natural Hub (228, 62) */}
            <g
              stroke="currentColor"
              className="text-foreground/25 dark:text-white/18"
              strokeWidth="0.85"
              strokeLinecap="round"
            >
              {/* Top Edge Rays */}
              <line x1="228" y1="62" x2="10" y2="0" />
              <line x1="228" y1="62" x2="55" y2="0" />
              <line x1="228" y1="62" x2="105" y2="0" />
              <line x1="228" y1="62" x2="155" y2="0" />
              <line x1="228" y1="62" x2="200" y2="0" />
              <line x1="228" y1="62" x2="245" y2="0" />
              <line x1="228" y1="62" x2="285" y2="0" />

              {/* Corner & Right Border Rays */}
              <line x1="228" y1="62" x2="318" y2="22" />
              <line x1="228" y1="62" x2="320" y2="75" />
              <line x1="228" y1="62" x2="320" y2="145" />
              <line x1="228" y1="62" x2="315" y2="225" />
              <line x1="228" y1="62" x2="305" y2="310" />
              <line x1="228" y1="62" x2="290" y2="360" />

              {/* Micro tension filaments at the hub */}
              <line x1="228" y1="62" x2="258" y2="38" strokeDasharray="1.5 2.5" strokeWidth="0.6" />
              <line x1="228" y1="62" x2="280" y2="92" strokeDasharray="1.5 2.5" strokeWidth="0.6" />
            </g>

            {/* Natural Catenary Arcs with Logarithmic Spacing */}
            <g
              stroke="currentColor"
              className="text-foreground/25 dark:text-white/20"
              strokeWidth="0.85"
              fill="none"
            >
              {/* Tier 1 - Center Hub Loop */}
              <path d="M 216.9 56.4 Q 221.1 57.6, 221.3 56.3 Q 224.4 57.5, 225.4 56.2 Q 227.6 57.4, 229.6 56.0 Q 230.8 57.3, 233.6 55.9 Q 233.7 58.1, 237.0 58.0 Q 235.2 61.0, 237.4 63.3 Q 235.4 65.9, 237.6 70.6 Q 235.3 72.1, 237.2 79.3 Q 234.8 79.2, 236.3 88.8 Q 233.9 85.2, 234.8 94.8" />

              {/* Tier 2 */}
              <path d="M 198.6 51.5 Q 208.5 53.8, 206.8 51.3 Q 214.9 53.7, 215.2 51.1 Q 221.1 53.6, 223.0 51.0 Q 227.3 53.4, 231.1 50.8 Q 233.2 53.3, 238.5 50.6 Q 238.5 54.7, 244.8 54.5 Q 241.2 60.1, 245.4 64.5 Q 241.5 69.1, 245.6 77.9 Q 241.3 80.3, 244.9 93.7 Q 240.4 93.0, 243.2 110.9 Q 238.6 103.8, 240.4 121.6" />

              {/* Tier 3 */}
              <path d="M 181.3 45.3 Q 197.9 49.4, 194.3 45.0 Q 207.8 49.2, 207.8 44.8 Q 217.5 49.0, 220.1 44.6 Q 226.9 48.9, 232.8 44.4 Q 236.0 48.7, 244.4 44.1 Q 244.0 50.9, 254.3 50.3 Q 248.0 59.1, 255.2 65.8 Q 248.5 72.7, 255.5 86.8 Q 248.2 89.8, 254.3 111.3 Q 246.7 109.0, 251.6 138.0 Q 244.1 125.1, 247.2 154.4" />

              {/* Tier 4 */}
              <path d="M 143.0 37.8 Q 171.3 44.0, 159.8 37.6 Q 184.6 43.8, 179.0 37.3 Q 199.0 43.6, 198.6 37.0 Q 212.9 43.4, 216.6 36.8 Q 226.4 43.2, 235.0 36.5 Q 239.3 43.1, 251.7 36.3 Q 250.7 46.3, 265.7 45.2 Q 256.4 57.8, 266.9 67.5 Q 257.0 77.2, 267.3 97.5 Q 256.4 101.2, 265.6 132.4 Q 254.3 128.0, 261.6 170.1 Q 250.5 150.5, 255.3 193.1" />

              {/* Tier 5 */}
              <path d="M 112.5 29.1 Q 153.1 38.2, 135.6 28.9 Q 170.9 38.1, 161.8 28.6 Q 189.9 37.9, 188.4 28.4 Q 208.2 37.7, 212.7 28.1 Q 225.9 37.5, 237.4 27.8 Q 242.8 37.3, 259.6 27.6 Q 257.5 41.6, 278.3 39.6 Q 264.8 56.6, 279.8 69.3 Q 265.5 81.6, 280.2 109.1 Q 264.7 112.5, 277.7 155.2 Q 261.9 147.0, 272.3 204.8 Q 256.9 175.6, 264.0 234.8" />

              {/* Tier 6 */}
              <path d="M 79.8 19.8 Q 133.3 32.0, 109.5 19.5 Q 155.8 31.7, 143.1 19.2 Q 179.9 31.5, 177.3 18.9 Q 203.0 31.3, 208.4 18.6 Q 225.3 31.1, 240.0 18.3 Q 246.6 30.9, 268.5 18.0 Q 265.2 36.2, 292.4 33.4 Q 274.4 55.2, 294.2 71.4 Q 275.2 86.7, 294.7 122.2 Q 274.2 125.6, 291.5 181.0 Q 270.6 169.0, 284.6 244.3 Q 264.4 205.0, 273.9 282.5" />

              {/* Tier 7 */}
              <path d="M 47.1 10.5 Q 114.2 25.9, 83.7 10.3 Q 141.4 25.7, 124.9 10.0 Q 170.4 25.5, 166.5 9.8 Q 198.2 25.3, 204.3 9.5 Q 224.8 25.2, 242.5 9.2 Q 250.1 25.0, 276.7 9.0 Q 272.1 31.4, 305.3 27.6 Q 282.9 53.9, 307.4 73.2 Q 283.7 91.1, 307.8 134.0 Q 282.5 136.9, 303.8 204.1 Q 278.1 187.8, 295.4 279.2 Q 270.7 229.8, 282.6 324.2" />

              {/* Tier 8 - Cascading Outermost Frame */}
              <path d="M 16.5 1.9 Q 98.9 21.1, 59.8 1.7 Q 130.0 20.9, 108.1 1.6 Q 163.0 20.8, 156.6 1.4 Q 194.4 20.7, 200.6 1.2 Q 224.3 20.6, 244.7 1.1 Q 252.8 20.5, 284.1 0.9 Q 277.3 27.8, 316.9 22.5 Q 289.2 52.9, 319.1 74.9 Q 290.0 94.4, 319.3 144.4 Q 288.5 145.2, 314.6 224.2 Q 283.5 201.3, 304.8 309.4 Q 275.2 247.4, 290.0 360.0" />
            </g>
          </g>

          {/* =========================================================
              HANGING THREAD OR SNAPPED REMNANT AT THE HUB
              Top of thread (hubX, hubY) is 100% anchored to the spoke intersection!
              Only the bottom of the thread and spider sway left and right!
              ========================================================= */}
          {isBroken ? (
            /* Broken frayed thread dangling directly from hub (228, 62) after snap */
            <path
              d={`M ${hubX} ${hubY} Q ${hubX - 2} ${hubY + 7}, ${hubX} ${hubY + 12}`}
              stroke="currentColor"
              className="text-foreground/60 dark:text-white/55"
              strokeWidth="0.85"
              fill="none"
              strokeLinecap="round"
            />
          ) : (
            <>
              {/* Dragline Silk: Top (hubX, hubY) is 100% stationary;
                  Bottom (x2) sways left and right in lockstep with the spider */}
              <motion.line
                x1={hubX}
                y1={hubY}
                animate={
                  prefersReducedMotion
                    ? { x2: hubX }
                    : { x2: [hubX - 6, hubX + 6, hubX - 6] }
                }
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                y2={hubY + restingLength}
                stroke="currentColor"
                className="text-foreground/60 dark:text-white/55"
                strokeWidth="0.85"
                strokeLinecap="round"
              />

              {/* Spider container:
                  Only the spider sways left and right, with natural subtle tilt rotation */}
              <motion.g
                ref={spiderContainerRef}
                animate={
                  prefersReducedMotion
                    ? { x: hubX, rotate: 0 }
                    : {
                        x: [hubX - 6, hubX + 6, hubX - 6],
                        rotate: [-3.5, 3.5, -3.5],
                      }
                }
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  y: hubY + restingLength,
                }}
              >
                <g
                  className="cursor-pointer pointer-events-auto group"
                  onClick={handleSnapAndFall}
                  onMouseEnter={() => {
                    playHover();
                  }}
                  role="button"
                  aria-label="Interactive spider - click to break web"
                >
                  {/* Invisible touch & click hit-target */}
                  <circle cx="0" cy="4" r="20" fill="transparent" />

                  {/* Silk Dragline Node */}
                  <circle
                    cx="0"
                    cy="-7.5"
                    r="0.75"
                    className="fill-foreground/80 dark:fill-white/70"
                  />

                  {/* 8 Delicate Jointed Spider Legs */}
                  <g
                    stroke="currentColor"
                    className="text-foreground/85 dark:text-zinc-200 transition-colors group-hover:text-primary"
                    strokeWidth="0.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  >
                    {/* Left Legs */}
                    <path d="M -1.5 2 Q -5.5 -1.5, -8 0.5 Q -10 2.5, -8.5 5.5" />
                    <path d="M -1.8 3.5 Q -7 1.5, -10.5 4 Q -12.5 7, -10.5 9.5" />
                    <path d="M -1.8 5 Q -7 7, -9.5 10 Q -11 13, -8.5 15" />
                    <path d="M -1.4 6.5 Q -5 9.5, -6.5 12.5 Q -7.5 15.5, -5 17.5" />

                    {/* Right Legs (Mirrored) */}
                    <path d="M 1.5 2 Q 5.5 -1.5, 8 0.5 Q 10 2.5, 8.5 5.5" />
                    <path d="M 1.8 3.5 Q 7 1.5, 10.5 4 Q 12.5 7, 10.5 9.5" />
                    <path d="M 1.8 5 Q 7 7, 9.5 10 Q 11 13, 8.5 15" />
                    <path d="M 1.4 6.5 Q 5 9.5, 6.5 12.5 Q 7.5 15.5, 5 17.5" />
                  </g>

                  {/* Spider Body - Realistic Teardrop Abdomen */}
                  <path
                    d="M 0 -7.2 C 2.5 -7.2, 3.6 -4, 3.2 -1 C 2.8 1.8, 1.8 3.2, 0 3.5 C -1.8 3.2, -2.8 1.8, -3.2 -1 C -3.6 -4, -2.5 -7.2, 0 -7.2 Z"
                    className="fill-foreground/90 dark:fill-zinc-200 transition-colors group-hover:fill-primary"
                  />

                  {/* Waist link */}
                  <line
                    x1="0"
                    y1="3.2"
                    x2="0"
                    y2="4.2"
                    stroke="currentColor"
                    className="text-foreground/80 dark:text-zinc-300"
                    strokeWidth="0.9"
                  />

                  {/* Cephalothorax (Compact Head) */}
                  <circle
                    cx="0"
                    cy="6.0"
                    r="1.8"
                    className="fill-foreground dark:fill-zinc-100"
                  />

                  {/* Micro Head Eyes */}
                  <circle cx="-0.6" cy="6.6" r="0.3" className="fill-background" />
                  <circle cx="0.6" cy="6.6" r="0.3" className="fill-background" />
                </g>
              </motion.g>
            </>
          )}
        </svg>
      </div>

      {/* =========================================================
          FALLING / LANDED SPIDER (Viewport-Fixed Physics Simulation)
          ========================================================= */}
      {isBroken && typeof document !== "undefined" &&
        createPortal(
          <motion.div
            className="fixed z-50 pointer-events-auto cursor-pointer select-none"
            style={{
              left: `${fallCoords.startX - 14}px`,
              top: `${fallCoords.startY - 14}px`,
            }}
            initial={{ x: 0, y: 0, rotate: 0 }}
            animate={
              status === "falling"
                ? {
                    y: [
                      0,
                      fallCoords.targetY,
                      fallCoords.targetY - 22,
                      fallCoords.targetY,
                      fallCoords.targetY - 6,
                      fallCoords.targetY,
                    ],
                    rotate: [0, 24, -20, 14, -6, 0],
                  }
                : status === "landed"
                ? {
                    y: fallCoords.targetY,
                    rotate: 0,
                  }
                : {
                    x: [0, 80, 160],
                    y: fallCoords.targetY,
                    opacity: [1, 0.7, 0],
                  }
            }
            transition={
              status === "falling"
                ? {
                    y: {
                      duration: 0.95,
                      times: [0, 0.62, 0.76, 0.88, 0.94, 1],
                      ease: ["easeIn", "easeOut", "easeIn", "easeOut", "easeIn"],
                    },
                    rotate: {
                      duration: 0.95,
                      ease: "easeInOut",
                    },
                  }
                : status === "scurrying"
                ? {
                    duration: 0.8,
                    ease: "easeIn",
                  }
                : {
                    duration: 0.2,
                  }
            }
            onClick={handleScurryAndReset}
            title={status === "landed" ? "Click to rebuild web" : undefined}
          >
            {/* Cute tooltip when landed at bottom of screen */}
            {status === "landed" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full text-[10px] font-mono bg-background/90 border border-border/80 shadow-xs text-muted-foreground select-none pointer-events-none"
              >
                tap to rebuild 🕸️
              </motion.div>
            )}

            <svg
              width="28"
              height="36"
              viewBox="-14 -20 28 36"
              fill="none"
              className="overflow-visible filter drop-shadow-sm"
            >
              {/* Dangling snapped silk trailing behind in the wind during fall */}
              {status === "falling" && (
                <motion.path
                  d="M 0 -7.2 Q 4 -16, -2 -24"
                  stroke="currentColor"
                  className="text-foreground/60 dark:text-zinc-300"
                  strokeWidth="0.85"
                  fill="none"
                  strokeLinecap="round"
                  animate={{
                    d: [
                      "M 0 -7.2 Q 4 -16, -2 -24",
                      "M 0 -7.2 Q -4 -16, 2 -24",
                      "M 0 -7.2 Q 4 -16, -2 -24",
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 0.18 }}
                />
              )}

              {/* 8 Articulated Legs (Flailing wildly during fall, resting firmly when landed) */}
              <g
                stroke="currentColor"
                className="text-foreground/90 dark:text-zinc-200"
                strokeWidth="0.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                {/* Left Legs */}
                <motion.path
                  d="M -1.5 2 Q -5.5 -1.5, -8 0.5 Q -10 2.5, -8.5 5.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M -1.5 2 Q -5.5 -3.5, -9 -1 Q -11 1, -9 4",
                            "M -1.5 2 Q -6.5 0.5, -9.5 3 Q -11 6, -9 8",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.09 }}
                />
                <motion.path
                  d="M -1.8 3.5 Q -7 1.5, -10.5 4 Q -12.5 7, -10.5 9.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M -1.8 3.5 Q -8 -0.5, -11.5 2 Q -13 5, -11 8",
                            "M -1.8 3.5 Q -7.5 3.5, -11 6.5 Q -12.5 10, -10 12",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.11 }}
                />
                <motion.path
                  d="M -1.8 5 Q -7 7, -9.5 10 Q -11 13, -8.5 15"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M -1.8 5 Q -6 5, -8.5 7.5 Q -10 10.5, -7.5 12.5",
                            "M -1.8 5 Q -7.5 8.5, -10.5 12 Q -12 15, -9.5 17",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.1 }}
                />
                <motion.path
                  d="M -1.4 6.5 Q -5 9.5, -6.5 12.5 Q -7.5 15.5, -5 17.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M -1.4 6.5 Q -4 7.5, -5.5 10.5 Q -6.5 13.5, -4 15.5",
                            "M -1.4 6.5 Q -5.5 11, -7.5 14 Q -8.5 17.5, -6 19.5",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.12 }}
                />

                {/* Right Legs (Mirrored) */}
                <motion.path
                  d="M 1.5 2 Q 5.5 -1.5, 8 0.5 Q 10 2.5, 8.5 5.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M 1.5 2 Q 6.5 0.5, 9.5 3 Q 11 6, 9 8",
                            "M 1.5 2 Q 5.5 -3.5, 9 -1 Q 11 1, 9 4",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.09 }}
                />
                <motion.path
                  d="M 1.8 3.5 Q 7 1.5, 10.5 4 Q 12.5 7, 10.5 9.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M 1.8 3.5 Q 7.5 3.5, 11 6.5 Q 12.5 10, 10 12",
                            "M 1.8 3.5 Q 8 -0.5, 11.5 2 Q 13 5, 11 8",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.11 }}
                />
                <motion.path
                  d="M 1.8 5 Q 7 7, 9.5 10 Q 11 13, 8.5 15"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M 1.8 5 Q 7.5 8.5, 10.5 12 Q 12 15, 9.5 17",
                            "M 1.8 5 Q 6 5, 8.5 7.5 Q 10 10.5, 7.5 12.5",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.1 }}
                />
                <motion.path
                  d="M 1.4 6.5 Q 5 9.5, 6.5 12.5 Q 7.5 15.5, 5 17.5"
                  animate={
                    status === "falling"
                      ? {
                          d: [
                            "M 1.4 6.5 Q 5.5 11, 7.5 14 Q 8.5 17.5, 6 19.5",
                            "M 1.4 6.5 Q 4 7.5, 5.5 10.5 Q 6.5 13.5, 4 15.5",
                          ],
                        }
                      : {}
                  }
                  transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.12 }}
                />
              </g>

              {/* Spider Body - Solid Teardrop Abdomen */}
              <path
                d="M 0 -7.2 C 2.5 -7.2, 3.6 -4, 3.2 -1 C 2.8 1.8, 1.8 3.2, 0 3.5 C -1.8 3.2, -2.8 1.8, -3.2 -1 C -3.6 -4, -2.5 -7.2, 0 -7.2 Z"
                className="fill-foreground/95 dark:fill-zinc-200"
              />

              {/* Waist link */}
              <line
                x1="0"
                y1="3.2"
                x2="0"
                y2="4.2"
                stroke="currentColor"
                className="text-foreground/80 dark:text-zinc-300"
                strokeWidth="0.9"
              />

              {/* Cephalothorax */}
              <circle
                cx="0"
                cy="6.0"
                r="1.8"
                className="fill-foreground dark:fill-zinc-100"
              />

              {/* Micro Eyes */}
              <circle cx="-0.6" cy="6.6" r="0.3" className="fill-background" />
              <circle cx="0.6" cy="6.6" r="0.3" className="fill-background" />
            </svg>
          </motion.div>,
          document.body
        )}
    </>
  );
}
