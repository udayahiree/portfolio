"use client";

import { useId, type SVGProps } from "react";

const RIBBON_PATH =
  "M -4 242 C 32 198, 52 124, 72 58 C 82 22, 114 22, 126 60 L 152 176 C 162 214, 194 214, 208 174 C 224 126, 240 64, 264 20";

export const NMULogo = ({
  className,
  width = "32",
  height = "32",
  ...props
}: SVGProps<SVGSVGElement> = {}) => {
  const uid = useId().replace(/:/g, "");
  const clipId = `nmu-sq-${uid}`;
  const bgId = `nmu-bg-${uid}`;
  const glowId = `nmu-glow-${uid}`;
  const depthId = `nmu-depth-${uid}`;
  const ribId = `nmu-rib-${uid}`;
  const specId = `nmu-spec-${uid}`;
  const rimId = `nmu-rim-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      {...(className ? { className } : { width, height })}
      aria-hidden="true"
      {...props}
    >
      <title>NMU Study Hub</title>
      <defs>
        <clipPath id={clipId}>
          <rect x="8" y="8" width="240" height="240" rx="58" />
        </clipPath>
        <linearGradient
          id={bgId}
          x1="16"
          y1="8"
          x2="240"
          y2="248"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0C1C59" />
          <stop offset="52%" stopColor="#060D30" />
          <stop offset="100%" stopColor="#020516" />
        </linearGradient>
        <radialGradient id={glowId} cx="26%" cy="22%" r="68%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.54" />
          <stop offset="55%" stopColor="#1D4ED8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#020516" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={depthId} cx="82%" cy="84%" r="48%">
          <stop offset="0%" stopColor="#2F6FED" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#020516" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={ribId}
          x1="20"
          y1="18"
          x2="236"
          y2="238"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="34%" stopColor="#E1EAFF" />
          <stop offset="72%" stopColor="#94B0FF" />
          <stop offset="100%" stopColor="#547BF2" />
        </linearGradient>
        <linearGradient
          id={specId}
          x1="28"
          y1="24"
          x2="176"
          y2="180"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={rimId}
          x1="20"
          y1="8"
          x2="236"
          y2="248"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
          <stop offset="40%" stopColor="rgba(147,180,255,0.16)" />
          <stop offset="100%" stopColor="rgba(147,180,255,0.08)" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="240" height="240" rx="58" fill={`url(#${bgId})`} />

      <g clipPath={`url(#${clipId})`}>
        <rect x="8" y="8" width="240" height="240" fill={`url(#${glowId})`} />
        <rect x="8" y="8" width="240" height="240" fill={`url(#${depthId})`} />

        {/* Soft elevation shadow under ribbon */}
        <path
          d={RIBBON_PATH}
          transform="translate(3 6)"
          stroke="#010310"
          strokeOpacity="0.48"
          strokeWidth="42"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Primary sculpted edge-bleed 'N' ribbon */}
        <path
          d={RIBBON_PATH}
          stroke={`url(#${ribId})`}
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle top-left specular sheen */}
        <path
          d={RIBBON_PATH}
          transform="translate(-1.5 -2)"
          stroke={`url(#${specId})`}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      <rect
        x="9"
        y="9"
        width="238"
        height="238"
        rx="57"
        stroke={`url(#${rimId})`}
        strokeWidth="2"
      />
    </svg>
  );
};

export default NMULogo;
