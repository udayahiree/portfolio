import type { SVGProps } from "react";

export const UdayUI = ({
  className,
  width = "32",
  height = "32",
  ...props
}: SVGProps<SVGSVGElement> = {}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 39 39"
      fill="none"
      {...(className ? { className } : { width, height })}
      {...props}
    >
        <g id="Repeat group 2_inner" data-figma-trr="r10u1.7-0f">
          <path
            d="M19.275 12.4001C19.3148 13.54 20.2938 14.4615 21.3668 14.0747C22.1303 13.7994 22.8424 13.3846 23.4644 12.8453C24.6115 11.8508 25.383 10.4933 25.6505 8.99899C25.9181 7.50466 25.6654 5.96378 24.9346 4.63315C24.2039 3.30253 23.0392 2.26253 21.6346 1.68648C20.2301 1.11043 18.6705 1.03313 17.2159 1.46747C15.7613 1.9018 14.4994 2.82153 13.6407 4.07337C12.7819 5.32522 12.3781 6.83355 12.4966 8.34701C12.5608 9.16778 12.7765 9.96317 13.1269 10.6952C13.6193 11.724 14.9634 11.7553 15.7921 10.9717C17.0839 9.75004 19.213 10.6232 19.275 12.4001Z"
            fill="url(#paint0_linear_449_80)"
          />
        </g>
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(14.8865 -7.58505) rotate(36)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(31.3883 -4.97142) rotate(72)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(43.2023 6.84257) rotate(108)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(45.8159 23.3444) rotate(144)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(38.2309 38.2309) rotate(-180)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(23.3444 45.8159) rotate(-144)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(6.84258 43.2023) rotate(-108)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(-4.97142 31.3883) rotate(-72)"
        />
        <use
          xlinkHref="#Repeat%20group%202_inner"
          transform="translate(-7.58505 14.8865) rotate(-36)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_449_80"
            x1="19.1154"
            y1="1.18994"
            x2="19.1154"
            y2="14.4681"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F0F9FF" />
            <stop offset="1" stopColor="#075985" />
          </linearGradient>
        </defs>
      </svg>
  );
};

export default UdayUI;
