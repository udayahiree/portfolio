import { useId, type SVGProps } from "react";

const RIBBON_PATH =
  "M 6 248 L 6 116 C 6 40, 44 8, 92 8 C 124 8, 136 52, 154 108 C 170 156, 182 184, 194 184 C 208 184, 214 144, 216 86 C 218 42, 224 14, 248 6 L 250 144 C 250 210, 216 248, 170 248 C 138 248, 124 206, 106 150 C 90 100, 78 72, 64 72 C 48 72, 42 114, 40 176 C 38 214, 34 236, 22 248 Z";

export const NMULogo = ({
  className,
  width = "32",
  height = "32",
  ...props
}: SVGProps<SVGSVGElement> = {}) => {
  const uid = useId().replace(/:/g, "");
  const clipId = `nmu-sq-${uid}`;
  const bgId = `nmu-bg-${uid}`;
  const ambId = `nmu-amb-${uid}`;
  const ribId = `nmu-rib-${uid}`;
  const specId = `nmu-spec-${uid}`;
  const rimId = `nmu-rim-${uid}`;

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
          <rect x={8} y={8} width={240} height={240} rx={58} />
        </clipPath>
        <linearGradient
          id={bgId}
          x1="20"
          y1="8"
          x2="236"
          y2="248"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0D1F6B" />
          <stop offset="50%" stopColor="#060E3C" />
          <stop offset="100%" stopColor="#020518" />
        </linearGradient>
        <radialGradient id={ambId} cx="24%" cy="22%" r="65%">
          <stop offset="0%" stopColor="#4F8DFD" stopOpacity={0.58} />
          <stop offset="55%" stopColor="#1E3A8A" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#020518" stopOpacity={0} />
        </radialGradient>
        <linearGradient
          id={ribId}
          x1="24"
          y1="16"
          x2="232"
          y2="240"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#E4EAFF" />
          <stop offset="68%" stopColor="#9CB0FF" />
          <stop offset="100%" stopColor="#6076E8" />
        </linearGradient>
        <radialGradient id={specId} cx="24%" cy="20%" r="40%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </radialGradient>
        <linearGradient
          id={rimId}
          x1="128"
          y1="8"
          x2="128"
          y2="248"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
          <stop offset="30%" stopColor="rgba(165,180,252,0.14)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect x={8} y={8} width={240} height={240} fill={`url(#${bgId})`} />
        <rect x={8} y={8} width={240} height={240} fill={`url(#${ambId})`} />
        <rect
          x={9.5}
          y={9.5}
          width={237}
          height={237}
          rx={56.5}
          stroke={`url(#${rimId})`}
          strokeWidth={2.5}
        />
        <path d={RIBBON_PATH} fill={`url(#${ribId})`} />
        <path d={RIBBON_PATH} fill={`url(#${specId})`} />
      </g>
    </svg>
  );
};

export default NMULogo;
