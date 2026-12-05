import { useId, type SVGProps } from "react";

export const SvgLogoIllustrator = ({
  className,
  width = "32",
  height = "32",
  ...props
}: SVGProps<SVGSVGElement> = {}) => {
  const uid = useId().replace(/:/g, "");
  const squircleId = `sli-squircle-${uid}`;
  const bgId = `sli-bg-${uid}`;
  const sheenId = `sli-sheen-${uid}`;
  const bevelId = `sli-bevel-${uid}`;
  const glassTopId = `sli-glass-top-${uid}`;
  const glassBottomId = `sli-glass-bottom-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      {...(className ? { className } : { width, height })}
      {...props}
    >
      <defs>
        <clipPath id={squircleId}>
          <rect x="8" y="8" width="240" height="240" rx="56" />
        </clipPath>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F9CF9" />
          <stop offset="52%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <radialGradient id={sheenId} cx="26%" cy="20%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={bevelId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.44)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.12)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.28)" />
        </linearGradient>
        <linearGradient id={glassTopId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.74" />
        </linearGradient>
        <linearGradient id={glassBottomId} x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.62" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="240" height="240" rx="56" fill={`url(#${bgId})`} />

      <g clipPath={`url(#${squircleId})`}>
        <circle cx="72" cy="56" r="148" fill={`url(#${sheenId})`} />

        <rect
          x="20"
          y="20"
          width="216"
          height="216"
          rx="46"
          fill="none"
          stroke={`url(#${bevelId})`}
          strokeWidth="3"
        />

        <path
          d="M64 146 C64 94 100 62 156 62 C164 62 168 68 164 75 C154 92 142 103 128 106 C110 110 98 124 94 144 C92 152 86 156 78 154 C69 152 64 150 64 146 Z"
          fill={`url(#${glassTopId})`}
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.5"
        />
        <path
          d="M192 110 C192 162 156 194 100 194 C92 194 88 188 92 181 C102 164 114 153 128 150 C146 146 158 132 162 112 C164 104 170 100 178 102 C187 104 192 106 192 110 Z"
          fill={`url(#${glassBottomId})`}
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
        />

        <path
          d="M128 104 L134 122 L152 128 L134 134 L128 152 L122 134 L104 128 L122 122 Z"
          fill="#FFFFFF"
        />
      </g>

      <rect
        x="9"
        y="9"
        width="238"
        height="238"
        rx="55"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
      />
    </svg>
  );
};

export default SvgLogoIllustrator;
