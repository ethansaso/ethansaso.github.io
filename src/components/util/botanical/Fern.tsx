import { SVGProps } from "react";

const LEAFLET_PATH = "M0 0 C 6 -4 22 -5 34 0 C 22 5 6 4 0 0 Z";

const LEAFLET_COUNT = 13;

/** A fern frond whose leaflets shrink toward the tip, in the current text colour. */
function Fern(props: SVGProps<SVGSVGElement>) {
  const leaflets = Array.from({ length: LEAFLET_COUNT }, (_, i) => {
    const y = 226 - i * 16;
    const scale = 1 - i * 0.065;
    return { y, scale };
  });

  return (
    <svg viewBox="0 0 120 240" aria-hidden="true" {...props}>
      <path
        d="M60 238 V 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {leaflets.map(({ y, scale }) => (
        <g key={y} fill="currentColor">
          <path
            d={LEAFLET_PATH}
            transform={`translate(61 ${y}) rotate(-28) scale(${scale * 1.4})`}
          />
          <path
            d={LEAFLET_PATH}
            transform={`translate(59 ${y}) rotate(208) scale(${scale * 1.4})`}
          />
        </g>
      ))}
    </svg>
  );
}

export default Fern;
