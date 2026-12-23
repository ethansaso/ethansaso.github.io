import classNames from "classnames";

interface WaveProps {
  /** Points the wave down, to close a band of colour instead of opening one. */
  flip?: boolean;
  className?: string;
}

/**
 * A decorative wavy edge in the current text colour. It carries the same grain
 * as the bands it joins, so the seam doesn't show.
 */
function Wave({ flip, className }: WaveProps) {
  return (
    <div
      aria-hidden="true"
      className={classNames(
        "grain mask-wave h-10 w-full bg-current md:h-16",
        { "rotate-180": flip },
        className,
      )}
    />
  );
}

export default Wave;
