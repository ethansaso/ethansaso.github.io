import type { IconDefinition } from "@fortawesome/free-brands-svg-icons";
import classNames from "classnames";
import type { LucideIcon } from "lucide-react";
import { SVGProps } from "react";

/** An icon drawn from a single path, for logos that neither icon set has. */
export interface PathIcon {
  viewBox: string;
  path: string;
}

/** A step on Tailwind's spacing scale, so `4` renders like `h-4`. */
type IconSize = 3 | 3.5 | 4 | 4.5 | 5 | 6 | 8;

type Breakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl";

type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  /** A Lucide icon, a Font Awesome brand icon for logos Lucide lacks, or a path icon for logos neither has. */
  icon: LucideIcon | IconDefinition | PathIcon;
  /** Icon height, either fixed or per breakpoint, such as `{ base: 4, lg: 5 }`. */
  size: IconSize | Partial<Record<Breakpoint, IconSize>>;
};

// Every class is written out in full so that Tailwind can find it in this file.
const SIZE_CLASSES: Record<Breakpoint, Record<IconSize, string>> = {
  base: {
    3: "h-3",
    3.5: "h-3.5",
    4: "h-4",
    4.5: "h-4.5",
    5: "h-5",
    6: "h-6",
    8: "h-8",
  },
  sm: {
    3: "sm:h-3",
    3.5: "sm:h-3.5",
    4: "sm:h-4",
    4.5: "sm:h-4.5",
    5: "sm:h-5",
    6: "sm:h-6",
    8: "sm:h-8",
  },
  md: {
    3: "md:h-3",
    3.5: "md:h-3.5",
    4: "md:h-4",
    4.5: "md:h-4.5",
    5: "md:h-5",
    6: "md:h-6",
    8: "md:h-8",
  },
  lg: {
    3: "lg:h-3",
    3.5: "lg:h-3.5",
    4: "lg:h-4",
    4.5: "lg:h-4.5",
    5: "lg:h-5",
    6: "lg:h-6",
    8: "lg:h-8",
  },
  xl: {
    3: "xl:h-3",
    3.5: "xl:h-3.5",
    4: "xl:h-4",
    4.5: "xl:h-4.5",
    5: "xl:h-5",
    6: "xl:h-6",
    8: "xl:h-8",
  },
  "2xl": {
    3: "2xl:h-3",
    3.5: "2xl:h-3.5",
    4: "2xl:h-4",
    4.5: "2xl:h-4.5",
    5: "2xl:h-5",
    6: "2xl:h-6",
    8: "2xl:h-8",
  },
};

/**
 * Renders an icon whose height comes from Tailwind's spacing scale. The width
 * follows the icon's aspect ratio, so wide logos are not shrunk to fit a square.
 */
function Icon({ icon, size, className, ...props }: IconProps) {
  const sizes = typeof size === "number" ? { base: size } : size;
  const classes = classNames(
    "inline-block shrink-0 w-auto align-middle",
    Object.entries(sizes).map(
      ([breakpoint, step]) => SIZE_CLASSES[breakpoint as Breakpoint][step],
    ),
    className,
  );

  if ("viewBox" in icon) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={icon.viewBox}
        fill="currentColor"
        aria-hidden={props["aria-label"] ? undefined : true}
        className={classes}
        {...props}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  if (!("prefix" in icon)) {
    const LucideComponent = icon;
    return <LucideComponent className={classes} {...props} />;
  }

  const [width, height, , , pathData] = icon.icon;
  const paths = Array.isArray(pathData) ? pathData : [pathData];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      fill="currentColor"
      aria-hidden={props["aria-label"] ? undefined : true}
      className={classes}
      {...props}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export default Icon;
