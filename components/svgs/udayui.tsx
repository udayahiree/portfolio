import { useId, type SVGProps } from "react";

export const UdayUI = ({
  className,
  width = "32",
  height = "32",
  ...props
}: SVGProps<SVGSVGElement> = {}) => {
  const uid = useId();
  const clipId = `${uid}-clip`;
  const bgId = `${uid}-bg`;
  const glowTlId = `${uid}-glow-tl`;
  const glowBrId = `${uid}-glow-br`;
  const sweepId = `${uid}-sweep`;
  const shadowId = `${uid}-shadow`;
  const pillarId = `${uid}-pillar`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      {...(className ? { className } : { width, height })}
      {...props}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="8" y="8" width="240" height="240" rx="56" />
        </clipPath>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#27272A" />
          <stop offset="48%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id={glowTlId} cx="22%" cy="16%" r="72%">
          <stop offset="0%" stopColor="#52525B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#27272A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowBrId} cx="84%" cy="86%" r="58%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sweepId} x1="22%" y1="78%" x2="78%" y2="26%">
          <stop offset="0%" stopColor="#A1A1AA" />
          <stop offset="30%" stopColor="#D4D4D8" />
          <stop offset="68%" stopColor="#F4F4F5" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <radialGradient id={shadowId} cx="50%" cy="35%" r="58%">
          <stop offset="0%" stopColor="#09090B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={pillarId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E4E4E7" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="240" height="240" rx="56" fill={`url(#${bgId})`} />

      <g clipPath={`url(#${clipId})`}>
        <circle cx="54" cy="42" r="160" fill={`url(#${glowTlId})`} />
        <circle cx="210" cy="214" r="142" fill={`url(#${glowBrId})`} />
        <circle cx="158" cy="100" r="112" fill="#FFFFFF" fillOpacity="0.05" />

        <rect
          x="20"
          y="20"
          width="216"
          height="216"
          rx="46"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="2.5"
        />

        <path
          d="M78 128 V 134 C 78 192 178 192 178 134 V 76"
          stroke={`url(#${sweepId})`}
          strokeWidth="36"
          strokeLinecap="round"
        />

        <circle cx="82" cy="150" r="18" fill={`url(#${shadowId})`} />

        <rect
          x="60"
          y="58"
          width="36"
          height="90"
          rx="18"
          fill={`url(#${pillarId})`}
        />
        <rect
          x="60.75"
          y="58.75"
          width="34.5"
          height="88.5"
          rx="17.25"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.5"
        />
      </g>

      <rect
        x="9"
        y="9"
        width="238"
        height="238"
        rx="55"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="2"
      />
    </svg>
  );
};

export default UdayUI;
