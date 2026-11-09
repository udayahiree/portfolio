"use client";

import { useEffect, useRef, useCallback } from "react";
import { useUiSounds } from "@/hooks/use-ui-sounds";

interface SilkStrand {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  baseSag: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  stiffness: number;
  damping: number;
  strokeWidth: number;
  opacity: number;
  dashArray?: string;
}

interface WebShockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

export function SvgPhysicsBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const strandsGroupRef = useRef<SVGGElement>(null);
  const shockwavesGroupRef = useRef<SVGGElement>(null);

  const { playClick, playHover } = useUiSounds();

  const WIDTH = 800;
  const HEIGHT = 220;

  // Build the organic interconnected spider silk web geometry (pure silk lines, ZERO dots)
  const buildWebTopology = useCallback((): SilkStrand[] => {
    const strands: SilkStrand[] = [];
    let idCounter = 0;

    // Natural asymmetrical hubs across the canvas
    const h1 = { x: 185, y: 50 }; // Dominant Left Hub
    const h2 = { x: 625, y: 64 }; // Secondary Right Hub
    const bridgeCenter = { x: 405, y: 92 }; // Natural hanging center sag

    // Outer Boundary Anchors for Web 1 (Spanning Top, Left edge, and Lower edge)
    const anchors1 = [
      { x: 0, y: 0 },
      { x: 45, y: 0 },
      { x: 100, y: 0 },
      { x: 160, y: 0 },
      { x: 225, y: 0 },
      { x: 300, y: 0 },
      { x: 380, y: 0 },
      { x: 460, y: 15 },
      { x: 430, y: 95 },
      { x: 365, y: 175 },
      { x: 280, y: 220 },
      { x: 185, y: 220 },
      { x: 95, y: 220 },
      { x: 0, y: 195 },
      { x: 0, y: 135 },
      { x: 0, y: 75 },
      { x: 0, y: 20 },
    ];

    // Outer Boundary Anchors for Web 2 (Spanning Top, Right edge, and Lower edge)
    const anchors2 = [
      { x: 480, y: 0 },
      { x: 550, y: 0 },
      { x: 625, y: 0 },
      { x: 700, y: 0 },
      { x: 775, y: 0 },
      { x: 800, y: 15 },
      { x: 800, y: 70 },
      { x: 800, y: 135 },
      { x: 800, y: 195 },
      { x: 740, y: 220 },
      { x: 650, y: 220 },
      { x: 560, y: 220 },
      { x: 475, y: 195 },
      { x: 430, y: 130 },
    ];

    // 1. Primary Structural Radiating Spokes for Web 1
    anchors1.forEach((a) => {
      strands.push({
        id: `spoke-1-${idCounter++}`,
        x1: h1.x,
        y1: h1.y,
        x2: a.x,
        y2: a.y,
        baseSag: 0.6,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0,
        stiffness: 0.12,
        damping: 0.91,
        strokeWidth: 0.85,
        opacity: 0.28,
      });
    });

    // 2. Primary Structural Radiating Spokes for Web 2
    anchors2.forEach((a) => {
      strands.push({
        id: `spoke-2-${idCounter++}`,
        x1: h2.x,
        y1: h2.y,
        x2: a.x,
        y2: a.y,
        baseSag: 0.6,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0,
        stiffness: 0.12,
        damping: 0.91,
        strokeWidth: 0.85,
        opacity: 0.28,
      });
    });

    // 3. Main Horizontal Structural Suspension Cables bridging across the banner
    strands.push({
      id: `bridge-main-1`,
      x1: h1.x,
      y1: h1.y,
      x2: bridgeCenter.x,
      y2: bridgeCenter.y,
      baseSag: 4.0,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      stiffness: 0.08,
      damping: 0.93,
      strokeWidth: 0.95,
      opacity: 0.38,
    });

    strands.push({
      id: `bridge-main-2`,
      x1: bridgeCenter.x,
      y1: bridgeCenter.y,
      x2: h2.x,
      y2: h2.y,
      baseSag: 4.0,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      stiffness: 0.08,
      damping: 0.93,
      strokeWidth: 0.95,
      opacity: 0.38,
    });

    strands.push({
      id: `bridge-upper-arch`,
      x1: h1.x,
      y1: h1.y,
      x2: h2.x,
      y2: h2.y,
      baseSag: 7.5,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      stiffness: 0.06,
      damping: 0.94,
      strokeWidth: 0.75,
      opacity: 0.24,
    });

    // Additional cross-canopy tension cables
    strands.push({
      id: `cross-top`,
      x1: 300,
      y1: 0,
      x2: 550,
      y2: 0,
      baseSag: 3.5,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      stiffness: 0.09,
      damping: 0.92,
      strokeWidth: 0.75,
      opacity: 0.22,
    });

    strands.push({
      id: `cross-mid`,
      x1: 365,
      y1: 175,
      x2: 475,
      y2: 195,
      baseSag: 5.0,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      stiffness: 0.07,
      damping: 0.93,
      strokeWidth: 0.75,
      opacity: 0.22,
    });

    // 4. Concentric Catenary Silk Spirals for Web 1 (Organic Logarithmic Spacing)
    const tiers = [0.15, 0.28, 0.44, 0.62, 0.80, 0.96];
    for (const t of tiers) {
      for (let i = 0; i < anchors1.length - 1; i++) {
        const a1 = anchors1[i];
        const a2 = anchors1[i + 1];

        const x1 = h1.x + (a1.x - h1.x) * t;
        const y1 = h1.y + (a1.y - h1.y) * t;
        const x2 = h1.x + (a2.x - h1.x) * t;
        const y2 = h1.y + (a2.y - h1.y) * t;

        // Natural catenary inward sag towards the hub
        const sag = 1.8 + t * 4.2;

        strands.push({
          id: `arc-1-${t}-${i}`,
          x1,
          y1,
          x2,
          y2,
          baseSag: sag,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          stiffness: 0.14,
          damping: 0.90,
          strokeWidth: 0.75,
          opacity: 0.22,
        });
      }
    }

    // 5. Concentric Catenary Silk Spirals for Web 2
    for (const t of tiers) {
      for (let i = 0; i < anchors2.length - 1; i++) {
        const a1 = anchors2[i];
        const a2 = anchors2[i + 1];

        const x1 = h2.x + (a1.x - h2.x) * t;
        const y1 = h2.y + (a1.y - h2.y) * t;
        const x2 = h2.x + (a2.x - h2.x) * t;
        const y2 = h2.y + (a2.y - h2.y) * t;

        const sag = 1.8 + t * 4.2;

        strands.push({
          id: `arc-2-${t}-${i}`,
          x1,
          y1,
          x2,
          y2,
          baseSag: sag,
          dx: 0,
          dy: 0,
          vx: 0,
          vy: 0,
          stiffness: 0.14,
          damping: 0.90,
          strokeWidth: 0.75,
          opacity: 0.22,
        });
      }
    }

    // 6. Micro Tension Filaments near the hubs (Fine dashed detail matching spider-corner)
    const microFilaments = [
      { p1: h1, p2: { x: h1.x + 24, y: h1.y - 18 } },
      { p1: h1, p2: { x: h1.x - 26, y: h1.y + 14 } },
      { p1: h1, p2: { x: h1.x + 16, y: h1.y + 24 } },
      { p1: h2, p2: { x: h2.x - 22, y: h2.y - 16 } },
      { p1: h2, p2: { x: h2.x + 25, y: h2.y + 18 } },
      { p1: h2, p2: { x: h2.x - 18, y: h2.y + 22 } },
    ];

    microFilaments.forEach((mf, idx) => {
      strands.push({
        id: `micro-${idx}`,
        x1: mf.p1.x,
        y1: mf.p1.y,
        x2: mf.p2.x,
        y2: mf.p2.y,
        baseSag: 0.5,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0,
        stiffness: 0.18,
        damping: 0.88,
        strokeWidth: 0.55,
        opacity: 0.18,
        dashArray: "1.5 2.5",
      });
    });

    // 7. Long hanging vertical silk draglines dropping naturally towards the bottom
    const draglines = [
      { x: h1.x, y: h1.y, len: 65, sag: 2.0 },
      { x: bridgeCenter.x, y: bridgeCenter.y, len: 75, sag: 2.8 },
      { x: h2.x, y: h2.y, len: 60, sag: 2.0 },
      { x: 310, y: 135, len: 45, sag: 1.5 },
      { x: 500, y: 140, len: 48, sag: 1.8 },
    ];

    draglines.forEach((dl, idx) => {
      strands.push({
        id: `dragline-${idx}`,
        x1: dl.x,
        y1: dl.y,
        x2: dl.x,
        y2: dl.y + dl.len,
        baseSag: dl.sag,
        dx: 0,
        dy: 0,
        vx: 0,
        vy: 0,
        stiffness: 0.06,
        damping: 0.94,
        strokeWidth: 0.75,
        opacity: 0.28,
      });
    });

    return strands;
  }, []);

  useEffect(() => {
    const strands = buildWebTopology();
    const shockwaves: WebShockwave[] = [];

    const strandsGroup = strandsGroupRef.current;
    const shockwavesGroup = shockwavesGroupRef.current;

    if (!strandsGroup || !shockwavesGroup) return;

    // Render initial clean SVG silk paths (ZERO dots!)
    strandsGroup.innerHTML = strands
      .map((s) => {
        const dashAttr = s.dashArray ? `stroke-dasharray="${s.dashArray}"` : "";
        return `<path id="${s.id}" fill="none" stroke="currentColor" stroke-opacity="${s.opacity.toFixed(2)}" stroke-width="${s.strokeWidth}" stroke-linecap="round" ${dashAttr} />`;
      })
      .join("");

    const pathElements = strands.map((s) => document.getElementById(s.id) as SVGPathElement | null);

    const mouse = {
      x: -1000,
      y: -1000,
      prevX: -1000,
      prevY: -1000,
      vx: 0,
      vy: 0,
      isHovered: false,
    };

    let animId: number;
    let time = 0;

    // Point to line segment distance calculation
    const distToSegment = (
      px: number,
      py: number,
      x1: number,
      y1: number,
      x2: number,
      y2: number
    ): { dist: number; t: number; projX: number; projY: number } => {
      const l2 = (x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1);
      if (l2 === 0) return { dist: Math.hypot(px - x1, py - y1), t: 0, projX: x1, projY: y1 };
      let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
      t = Math.max(0, Math.min(1, t));
      const projX = x1 + t * (x2 - x1);
      const projY = y1 + t * (y2 - y1);
      return { dist: Math.hypot(px - projX, py - projY), t, projX, projY };
    };

    const loop = () => {
      time += 0.02;

      // Mouse speed tracking
      if (mouse.isHovered) {
        mouse.vx = mouse.x - mouse.prevX;
        mouse.vy = mouse.y - mouse.prevY;
        mouse.prevX = mouse.x;
        mouse.prevY = mouse.y;
      } else {
        mouse.vx *= 0.85;
        mouse.vy *= 0.85;
      }

      // Physics update for each silk strand
      for (let i = 0; i < strands.length; i++) {
        const s = strands[i];

        // 1. Hooke's Law Spring Restoring Force towards equilibrium
        const fx = -s.stiffness * s.dx;
        const fy = -s.stiffness * s.dy;

        // 2. Subtle organic air draft (gentle breathing sway like real spider silk)
        const ambientDraft = Math.sin(time * 1.2 + i * 0.4) * 0.35;

        // 3. Mouse Plucking & Deflection Force
        let pluckX = 0;
        let pluckY = 0;

        if (mouse.isHovered) {
          const { dist, t } = distToSegment(mouse.x, mouse.y, s.x1, s.y1, s.x2, s.y2);
          const threshold = 26; // Pluck radius in pixels

          if (dist < threshold && t > 0.05 && t < 0.95) {
            const intensity = Math.pow(1 - dist / threshold, 2);
            const speedMag = Math.hypot(mouse.vx, mouse.vy);
            const impulseMag = Math.min(16, speedMag * 0.6 + 2.2) * intensity;

            if (speedMag > 0.5) {
              pluckX = (mouse.vx / speedMag) * impulseMag;
              pluckY = (mouse.vy / speedMag) * impulseMag;
            } else {
              const dx = mouse.x - (s.x1 + s.x2) / 2;
              const dy = mouse.y - (s.y1 + s.y2) / 2;
              const d = Math.hypot(dx, dy) || 1;
              pluckX = (dx / d) * impulseMag * 0.5;
              pluckY = (dy / d) * impulseMag * 0.5;
            }
          }
        }

        // Integrate acceleration, damping, and position
        s.vx = (s.vx + fx + pluckX) * s.damping;
        s.vy = (s.vy + fy + pluckY + ambientDraft) * s.damping;

        s.dx += s.vx;
        s.dy += s.vy;

        // Clamp extreme deflections for physical stability
        const maxDeflect = 40;
        s.dx = Math.max(-maxDeflect, Math.min(maxDeflect, s.dx));
        s.dy = Math.max(-maxDeflect, Math.min(maxDeflect, s.dy));

        // Render dynamic quadratic Bezier curve
        const midX = (s.x1 + s.x2) / 2 + s.dx;
        const midY = (s.y1 + s.y2) / 2 + s.baseSag + s.dy;

        const pathEl = pathElements[i];
        if (pathEl) {
          pathEl.setAttribute(
            "d",
            `M ${s.x1.toFixed(1)} ${s.y1.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)}, ${s.x2.toFixed(1)} ${s.y2.toFixed(1)}`
          );
        }
      }

      // Update Shockwaves
      if (shockwavesGroup) {
        let swHtml = "";
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.radius += 4.5;
          sw.opacity *= 0.93;

          if (sw.radius > sw.maxRadius || sw.opacity < 0.01) {
            shockwaves.splice(i, 1);
            continue;
          }

          swHtml += `<circle cx="${sw.x.toFixed(1)}" cy="${sw.y.toFixed(1)}" r="${sw.radius.toFixed(1)}" fill="none" stroke="currentColor" stroke-opacity="${sw.opacity.toFixed(3)}" stroke-width="0.85" stroke-dasharray="3 3" />`;
        }
        shockwavesGroup.innerHTML = swHtml;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    const svgEl = svgRef.current;
    if (!svgEl) return;

    const toSvgCoords = (e: MouseEvent | Touch): { x: number; y: number } => {
      const rect = svgEl.getBoundingClientRect();
      const scaleX = WIDTH / rect.width;
      const scaleY = HEIGHT / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { x, y } = toSvgCoords(e);
      mouse.x = x;
      mouse.y = y;
      if (!mouse.isHovered) {
        mouse.prevX = x;
        mouse.prevY = y;
        mouse.isHovered = true;
      }
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const { x, y } = toSvgCoords(e);
      mouse.x = x;
      mouse.y = y;
      mouse.prevX = x;
      mouse.prevY = y;
      mouse.isHovered = true;
      playHover();
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    // Clicking plucks the web and sends acoustic shockwaves across the silk
    const handleClick = (e: MouseEvent) => {
      const { x, y } = toSvgCoords(e);
      playClick();

      shockwaves.push({
        x,
        y,
        radius: 6,
        maxRadius: 210,
        opacity: 0.5,
      });

      // Apply transverse impulse wave to silk strands based on distance
      for (const s of strands) {
        const midX = (s.x1 + s.x2) / 2;
        const midY = (s.y1 + s.y2) / 2;
        const dist = Math.hypot(midX - x, midY - y);

        if (dist < 220) {
          const factor = Math.cos((dist / 220) * (Math.PI / 2));
          const impulse = (Math.sin(dist * 0.1) > 0 ? 1 : -1) * 15 * factor;
          s.vy += impulse;
          s.vx += (Math.random() - 0.5) * 7 * factor;
        }
      }
    };

    // Mobile touch gestures
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const { x, y } = toSvgCoords(e.touches[0]);
        mouse.x = x;
        mouse.y = y;
        mouse.isHovered = true;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const { x, y } = toSvgCoords(e.touches[0]);
        mouse.x = x;
        mouse.y = y;
        mouse.prevX = x;
        mouse.prevY = y;
        mouse.isHovered = true;
        playClick();

        shockwaves.push({
          x,
          y,
          radius: 8,
          maxRadius: 180,
          opacity: 0.5,
        });

        for (const s of strands) {
          const midX = (s.x1 + s.x2) / 2;
          const midY = (s.y1 + s.y2) / 2;
          const dist = Math.hypot(midX - x, midY - y);
          if (dist < 180) {
            s.vy += (1 - dist / 180) * 12;
          }
        }
      }
    };

    const handleTouchEnd = () => {
      mouse.isHovered = false;
    };

    svgEl.addEventListener("mousemove", handleMouseMove, { passive: true });
    svgEl.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    svgEl.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    svgEl.addEventListener("click", handleClick);
    svgEl.addEventListener("touchstart", handleTouchStart, { passive: true });
    svgEl.addEventListener("touchmove", handleTouchMove, { passive: true });
    svgEl.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      svgEl.removeEventListener("mousemove", handleMouseMove);
      svgEl.removeEventListener("mouseenter", handleMouseEnter);
      svgEl.removeEventListener("mouseleave", handleMouseLeave);
      svgEl.removeEventListener("click", handleClick);
      svgEl.removeEventListener("touchstart", handleTouchStart);
      svgEl.removeEventListener("touchmove", handleTouchMove);
      svgEl.removeEventListener("touchend", handleTouchEnd);
    };
  }, [buildWebTopology, playClick, playHover]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-40 sm:h-48 md:h-52 overflow-hidden bg-background border-b border-border/40 select-none group cursor-crosshair"
      role="img"
      aria-label="Interactive Spider Silk Web Physics Banner"
    >
      {/* Subtle Atmospheric Gradient Backdrop */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Pure Vector Spider Silk SVG (Pure lines only, ZERO dots) */}
      <svg
        ref={svgRef}
        viewBox="0 0 800 220"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block text-foreground"
      >
        {/* Dynamic Acoustic Silk Shockwaves */}
        <g ref={shockwavesGroupRef} pointerEvents="none" className="text-foreground/30 dark:text-white/35" />

        {/* Dynamic Silk Strands (Spokes, Catenaries, Bridge Draglines) */}
        <g ref={strandsGroupRef} pointerEvents="none" className="text-foreground dark:text-white" />
      </svg>

      {/* Soft Bottom Gradient Dissolve into Profile Body */}
      <div
        className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Side Edge Vignette Softeners */}
      <div
        className="absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-background/40 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-background/40 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />
    </div>
  );
}
