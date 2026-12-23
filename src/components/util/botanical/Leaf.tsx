import { SVGProps } from "react";

/** A lobed oak leaf with a midrib and veins, filled with the current text colour. */
function Leaf(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 160" aria-hidden="true" {...props}>
      <path
        d="M50 6 C 58 6, 62 14, 58 24 C 66 20, 78 24, 76 34 C 74 42, 64 44, 61 50 C 72 48, 88 54, 86 66 C 84 78, 70 78, 63 84 C 74 84, 86 92, 82 102 C 78 112, 66 110, 61 116 C 68 116, 74 124, 69 130 C 64 136, 56 136, 52 140 L 52 155 Q 50 157.5 48 155 L 48 140 C 44 136, 36 136, 31 130 C 26 124, 32 116, 39 116 C 34 110, 22 112, 18 102 C 14 92, 26 84, 37 84 C 30 78, 16 78, 14 66 C 12 54, 28 48, 39 50 C 36 44, 26 42, 24 34 C 22 24, 34 20, 42 24 C 38 14, 42 6, 50 6 Z"
        fill="currentColor"
      />
      <path
        d="M50 14 V 150 M50 42 L 70 32 M50 42 L 30 32 M50 74 L 79 62 M50 74 L 21 62 M50 108 L 76 97 M50 108 L 24 97 M50 136 L 65 127 M50 136 L 35 127"
        fill="none"
        stroke="var(--color-base-100)"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Leaf;
