import { SVGProps } from "react";

// Each leaf is drawn pointing up from its base, then placed along the stem.
const LEAF_PATH = "M0 0 C 11 -9 15 -28 0 -46 C -15 -28 -11 -9 0 0 Z";

const LEAVES = [
  { x: 59, y: 204, angle: -58, scale: 1 },
  { x: 60, y: 176, angle: 54, scale: 1 },
  { x: 61, y: 146, angle: -52, scale: 0.95 },
  { x: 60, y: 116, angle: 50, scale: 0.9 },
  { x: 58, y: 88, angle: -46, scale: 0.82 },
  { x: 56, y: 62, angle: 42, scale: 0.72 },
  { x: 57, y: 38, angle: -34, scale: 0.6 },
  { x: 61, y: 12, angle: 8, scale: 0.55 },
];

/** A stem with alternating leaves, drawn in the current text colour. */
function Sprig(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 240" aria-hidden="true" {...props}>
      <path
        d="M60 238 C 57 190 64 140 58 92 C 55 60 58 34 61 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {LEAVES.map(({ x, y, angle, scale }) => (
        <path
          key={`${x}-${y}`}
          d={LEAF_PATH}
          fill="currentColor"
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
        />
      ))}
    </svg>
  );
}

export default Sprig;
