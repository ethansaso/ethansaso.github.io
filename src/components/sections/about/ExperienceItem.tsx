import classNames from "classnames";

interface ExperienceDate {
  label: string;
  dateTime: string;
}

export interface Experience {
  name: string;
  href: string;
  logo: string;
  logoAlt: string;
  padLogo?: boolean;
  /** Adds a light backdrop for logos that are illegible on a dark background. */
  logoBackdrop?: boolean;
  start: ExperienceDate;
  /** Omitted for ongoing positions, which display "Present". */
  end?: ExperienceDate;
  details: string[];
}

function ExperienceItem({
  name,
  href,
  logo,
  logoAlt,
  padLogo,
  logoBackdrop,
  start,
  end,
  details,
}: Experience) {
  return (
    <li className="flex items-end">
      <div
        className={classNames(
          "rounded-full overflow-hidden w-9 h-9 md:w-10 md:h-10 shrink-0 border-2 border-neutral",
          { "p-1": padLogo, "bg-base-content": logoBackdrop },
        )}
      >
        <img alt={logoAlt} src={logo} />
      </div>
      <div className="font-medium ml-5 text-xs w-full">
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-2 sm:gap-4">
          <a
            href={href}
            className="rounded-full px-2 -my-0.5 -ml-2 py-0.5 hover:bg-neutral transition-colors duration-200 text-sm"
          >
            {name}
          </a>
          <div className="font-normal text-neutral-content flex gap-2">
            <time dateTime={start.dateTime}>{start.label}</time>–
            {end ? (
              <time dateTime={end.dateTime}>{end.label}</time>
            ) : (
              <span>Present</span>
            )}
          </div>
        </div>
        {details.map((detail) => (
          <div key={detail} className="mt-0.5 text-neutral-content">
            {detail}
          </div>
        ))}
      </div>
    </li>
  );
}

export default ExperienceItem;
