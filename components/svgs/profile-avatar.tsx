"use client";

import { useId, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface ProfileAvatarProps {
  className?: string;
  size?: number;
  interactive?: boolean;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const HEAD_SPRING = { stiffness: 260, damping: 18, mass: 0.65 };
const FEATURE_SPRING = { stiffness: 320, damping: 20, mass: 0.5 };
const HAIR_SPRING = { stiffness: 200, damping: 14, mass: 0.75 };
const BODY_SPRING = { stiffness: 300, damping: 24, mass: 0.8 };

export function ProfileAvatar({
  className = "",
  size,
  interactive = true,
}: ProfileAvatarProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springHeadX = useSpring(pointerX, HEAD_SPRING);
  const springHeadY = useSpring(pointerY, HEAD_SPRING);
  const springFeatureX = useSpring(pointerX, FEATURE_SPRING);
  const springFeatureY = useSpring(pointerY, FEATURE_SPRING);
  const springHairX = useSpring(pointerX, HAIR_SPRING);
  const springHairY = useSpring(pointerY, HAIR_SPRING);
  const springBodyX = useSpring(pointerX, BODY_SPRING);
  const springBodyY = useSpring(pointerY, BODY_SPRING);

  // Layered parallax transforms driven by pointer springs
  const bgX = useTransform(springBodyX, (v) => v * -3.5);
  const bgY = useTransform(springBodyY, (v) => v * -3.5);

  const bodyX = useTransform(springBodyX, (v) => v * 1.6);
  const bodyY = useTransform(springBodyY, (v) => v * 1.4);
  const tieRotate = useTransform(springHairX, (v) => v * 3.8);

  const headX = useTransform(springHeadX, (v) => v * 3.2);
  const headY = useTransform(springHeadY, (v) => v * 2.6);
  const headRotate = useTransform(springHeadX, (v) => v * 4.5);

  const hairX = useTransform(springHairX, (v) => v * 1.4);
  const hairY = useTransform(springHairY, (v) => v * 1.1);

  const featuresX = useTransform(springFeatureX, (v) => v * 2.4);
  const featuresY = useTransform(springFeatureY, (v) => v * 1.9);
  const pupilX = useTransform(springFeatureX, (v) => v * 2.1);
  const pupilY = useTransform(springFeatureY, (v) => v * 1.4);

  const active = interactive && hovered && !prefersReducedMotion;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const clipId = `pa-clip-${uid}`;
  const bgGradId = `pa-bg-${uid}`;
  const haloGradId = `pa-halo-${uid}`;
  const suitGradId = `pa-suit-${uid}`;
  const lapelGradId = `pa-lapel-${uid}`;
  const tieGradId = `pa-tie-${uid}`;
  const shirtGradId = `pa-shirt-${uid}`;
  const skinGradId = `pa-skin-${uid}`;
  const hairGradId = `pa-hair-${uid}`;
  const sheenGradId = `pa-sheen-${uid}`;

  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full h-full select-none ${className}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => interactive && setHovered(true)}
      onPointerLeave={handlePointerLeave}
      whileTap={
        interactive && !prefersReducedMotion ? { scale: 0.94 } : undefined
      }
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        width={size ?? "100%"}
        height={size ?? "100%"}
        fill="none"
        role="img"
        aria-label="Uday Ahire custom illustrated avatar"
        className="w-full h-full block"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="128" cy="128" r="124" />
          </clipPath>

          {/* Soft studio sky backdrop matching reference portrait */}
          <linearGradient id={bgGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93B7D3" />
            <stop offset="56%" stopColor="#C9DFEE" />
            <stop offset="100%" stopColor="#F3F8FC" />
          </linearGradient>

          {/* Subtle studio backlight halo */}
          <radialGradient id={haloGradId} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="65%" stopColor="#DBEAFE" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
          </radialGradient>

          {/* Tailored navy suit blazer */}
          <linearGradient id={suitGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27456C" />
            <stop offset="55%" stopColor="#1B3252" />
            <stop offset="100%" stopColor="#102037" />
          </linearGradient>

          <linearGradient id={lapelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#315480" />
            <stop offset="100%" stopColor="#192F4C" />
          </linearGradient>

          {/* Navy textured tie */}
          <linearGradient id={tieGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#375680" />
            <stop offset="100%" stopColor="#182942" />
          </linearGradient>

          {/* Crisp white dress shirt */}
          <linearGradient id={shirtGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>

          {/* Warm natural skin tone matching photo */}
          <linearGradient id={skinGradId} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#F8D2B5" />
            <stop offset="60%" stopColor="#E9B58F" />
            <stop offset="100%" stopColor="#D69A73" />
          </linearGradient>

          {/* Deep dark-navy/black voluminous hair */}
          <linearGradient id={hairGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262C3B" />
            <stop offset="45%" stopColor="#141923" />
            <stop offset="100%" stopColor="#090C12" />
          </linearGradient>

          {/* Subtle studio light sweep on hover */}
          <linearGradient id={sheenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Backdrop Circle */}
        <circle cx="128" cy="128" r="124" fill={`url(#${bgGradId})`} />

        <g clipPath={`url(#${clipId})`}>
          {/* Cursor-reactive Studio Backlight */}
          <motion.circle
            cx="128"
            cy="118"
            r="102"
            fill={`url(#${haloGradId})`}
            style={
              prefersReducedMotion
                ? undefined
                : { x: bgX, y: bgY, transformOrigin: "128px 118px" }
            }
            initial={false}
            animate={
              active
                ? { scale: 1.14, opacity: 1 }
                : { scale: 1, opacity: 0.78 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          />

          {/* Shoulders, Blazer, Shirt & Tie (grounded body parallax layer) */}
          <motion.g
            style={prefersReducedMotion ? undefined : { x: bodyX, y: bodyY }}
            initial={false}
            animate={active ? { y: 1.5 } : { y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            {/* Neck with soft jawline cast shadow */}
            <path
              d="M104 148 L152 148 L157 196 L99 196 Z"
              fill="#DCA079"
            />
            <path
              d="M104 150 Q128 170 152 150 L152 164 Q128 180 104 164 Z"
              fill="#BC7D57"
              opacity="0.42"
            />

            {/* Tailored Navy Suit Shoulders */}
            <path
              d="M14 260 C20 205 53 179 96 171 L128 240 L160 171 C203 179 236 205 242 260 Z"
              fill={`url(#${suitGradId})`}
            />

            {/* Crisp White Dress Shirt V */}
            <path
              d="M95 171 L128 242 L161 171 L152 163 L128 175 L104 163 Z"
              fill={`url(#${shirtGradId})`}
            />

            {/* Left & Right Shirt Collar Flaps */}
            <path
              d="M104 162 L125 184 L106 194 L94 172 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M152 162 L131 184 L150 194 L162 172 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* Navy Tie Knot & Blade (pendulum spring physics) */}
            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotate: tieRotate, transformOrigin: "128px 180px" }
              }
            >
              <path
                d="M122 190 L134 190 L141 258 L115 258 Z"
                fill={`url(#${tieGradId})`}
              />
              <path
                d="M119 177 Q128 174 137 177 L134 192 Q128 194 122 192 Z"
                fill="#2D4B74"
                stroke="#16253C"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Left & Right Notched Suit Lapels */}
            <path
              d="M95 171 L78 189 L90 195 L82 203 L124 258 L128 242 Z"
              fill={`url(#${lapelGradId})`}
              stroke="#12233B"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M161 171 L178 189 L166 195 L174 203 L132 258 L128 242 Z"
              fill={`url(#${lapelGradId})`}
              stroke="#12233B"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Cursor-reactive Head & Voluminous Curly Hair */}
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : {
                    x: headX,
                    y: headY,
                    rotate: headRotate,
                    transformOrigin: "128px 146px",
                  }
            }
          >
            {/* Ears (tucked cleanly behind temples) */}
            <path
              d="M86 105 C77 104 75 117 79 127 C81 132 86 134 89 131 Z"
              fill="#DDA17A"
            />
            <path
              d="M170 105 C179 104 181 117 177 127 C175 132 170 134 167 131 Z"
              fill="#DDA17A"
            />

            {/* Back/Side Hair Base */}
            <path
              d="M78 112 C74 82 82 58 100 50 L156 50 C174 58 182 82 178 112 Z"
              fill={`url(#${hairGradId})`}
            />

            {/* Face Contour — fuller warm cheeks tapering cleanly to chin */}
            <path
              d="M84 82 C84 62 103 52 128 52 C153 52 172 62 172 82 L171 114 C171 134 157 151 140 158 C132 161 124 161 116 158 C99 151 85 134 85 114 Z"
              fill={`url(#${skinGradId})`}
            />

            {/* Soft Cheek & Chin Shading */}
            <ellipse
              cx="98"
              cy="127"
              rx="10"
              ry="6"
              fill="#E5987E"
              opacity="0.2"
            />
            <ellipse
              cx="158"
              cy="127"
              rx="10"
              ry="6"
              fill="#E5987E"
              opacity="0.2"
            />
            <path
              d="M91 129 C96 144 109 154 128 157 C147 154 160 144 165 129"
              stroke="#C98A63"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.3"
            />

            {/* Facial Features Parallax Layer (eyes, brows, nose, smile) */}
            <motion.g
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: featuresX, y: featuresY }
              }
            >
              {/* Natural Straight-Curved Adult Eyebrows */}
              <motion.path
                d="M94 94 Q105 90 116 93"
                stroke="#151821"
                strokeWidth="4"
                strokeLinecap="round"
                initial={false}
                animate={active ? { y: -1.8 } : { y: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
              />
              <motion.path
                d="M140 93 Q151 90 162 94"
                stroke="#151821"
                strokeWidth="4"
                strokeLinecap="round"
                initial={false}
                animate={active ? { y: -1.2 } : { y: 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
              />

              {/* Left Eye — warm natural eye at rest, smooth wink on hover */}
              <motion.g
                initial={false}
                animate={
                  active
                    ? { opacity: 0, scaleY: 0.2 }
                    : { opacity: 1, scaleY: 1 }
                }
                transition={{ duration: 0.12, ease: EASE_OUT }}
                style={{ transformOrigin: "106px 106px" }}
              >
                <ellipse cx="106" cy="106" rx="8.2" ry="5" fill="#FFFFFF" />
                <motion.g
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: pupilX, y: pupilY }
                  }
                >
                  <circle cx="106" cy="106" r="4.2" fill="#1C1410" />
                  <circle cx="104.7" cy="104.7" r="1.4" fill="#FFFFFF" />
                </motion.g>
                <path
                  d="M97.5 104.5 Q106 99 114.5 104.5"
                  stroke="#18181B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </motion.g>
              <motion.path
                d="M98 107 Q106 101 114 107"
                stroke="#18181B"
                strokeWidth="3.4"
                strokeLinecap="round"
                initial={false}
                animate={
                  active
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.85 }
                }
                transition={{ duration: 0.14, ease: EASE_OUT }}
                style={{ transformOrigin: "106px 105px" }}
              />

              {/* Right Eye — tracks pointer smoothly */}
              <motion.g
                initial={false}
                animate={active ? { scaleY: 1.05 } : { scaleY: 1 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                style={{ transformOrigin: "150px 106px" }}
              >
                <ellipse cx="150" cy="106" rx="8.2" ry="5" fill="#FFFFFF" />
                <motion.g
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { x: pupilX, y: pupilY }
                  }
                >
                  <circle cx="150" cy="106" r="4.2" fill="#1C1410" />
                  <circle cx="148.7" cy="104.7" r="1.4" fill="#FFFFFF" />
                </motion.g>
                <path
                  d="M141.5 104.5 Q150 99 158.5 104.5"
                  stroke="#18181B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* Soft Natural Nose Shading (matches photo's rounded nose) */}
              <path
                d="M128 106 L128 119"
                stroke="#D49670"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M122 123 Q128 127 134 123"
                stroke="#BE7F5A"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Natural Warm Smile (soft lip tone + subtle upper teeth) */}
              <motion.g
                initial={false}
                animate={
                  active ? { scale: 1.05, y: -0.4 } : { scale: 1, y: 0 }
                }
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                style={{ transformOrigin: "128px 139px" }}
              >
                <path
                  d="M114 136 Q128 140 142 136 Q138 144 128 144 Q118 144 114 136 Z"
                  fill="#FFFFFF"
                />
                <path
                  d="M113 135.5 Q128 139.5 143 135.5"
                  stroke="#B8705E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M117 141.5 Q128 147 139 141.5"
                  stroke="#C47B68"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </motion.g>
            </motion.g>

            {/* Voluminous Fluffy Curly Hair Crown (secondary spring lag) */}
            <motion.g
              style={
                prefersReducedMotion ? undefined : { x: hairX, y: hairY }
              }
            >
              <path
                d="M81 107
                   C75 95 73 80 78 68
                   C71 57 77 42 90 38
                   C95 25 111 20 124 25
                   C134 16 154 18 164 31
                   C179 32 189 47 183 62
                   C189 74 184 93 175 107
                   C172 91 169 80 163 74
                   C155 67 144 73 134 68
                   C125 63 118 56 107 60
                   C95 64 89 80 86 96
                   C84 102 82 105 81 107 Z"
                fill={`url(#${hairGradId})`}
              />
              {/* Soft Curly Texture Highlights */}
              <path
                d="M99 41 Q113 33 125 39 M137 33 Q152 30 163 42 M90 56 Q102 48 115 53 M154 50 Q167 48 175 58"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </motion.g>
          </motion.g>

          {/* Subtle Diagonal Studio Sheen Sweep on Hover */}
          <motion.rect
            x="-90"
            y="-40"
            width="64"
            height="340"
            transform="rotate(24 128 128)"
            fill={`url(#${sheenGradId})`}
            initial={false}
            animate={
              active ? { x: 320, opacity: 1 } : { x: -90, opacity: 0 }
            }
            transition={{ duration: 0.52, ease: EASE_OUT }}
          />
        </g>

        {/* Crisp Inner Rim Highlight */}
        <circle
          cx="128"
          cy="128"
          r="123"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth="2.5"
        />
      </svg>
    </motion.div>
  );
}
