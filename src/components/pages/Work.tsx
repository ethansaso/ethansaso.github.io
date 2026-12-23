import classNames from "classnames";
import { WORK } from "../../data/work";
import usePageTitle from "../../hooks/usePageTitle";
import PageHeader from "../util/PageHeader";

function Work() {
  usePageTitle("Work");

  return (
    <div className="container mx-auto px-6 md:px-10">
      <PageHeader title="Work" />
      <ol className="max-w-3xl divide-y divide-base-300 pb-24">
        {WORK.map((entry) => (
          <li
            key={entry.title}
            className="grid grid-cols-[auto_1fr] items-start gap-x-5 py-8 first:pt-0 sm:gap-x-7"
          >
            <div
              className={classNames(
                "size-12 overflow-hidden rounded-full border border-base-300 bg-base-100 sm:size-14",
                { "p-1.5": entry.padLogo },
              )}
            >
              {/* The organization is named beside the logo, so the image is decorative. */}
              <img
                alt=""
                src={entry.logo}
                className="size-full object-contain"
              />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">{entry.title}</h2>
              <p className="mt-1 text-sm text-base-content/70">
                <a
                  href={entry.href}
                  className="underline-offset-4 hover:text-leaf hover:underline"
                >
                  {entry.org}
                </a>
                {" | "}
                <time dateTime={entry.start.dateTime}>{entry.start.label}</time>
                {" – "}
                {entry.end ? (
                  <time dateTime={entry.end.dateTime}>{entry.end.label}</time>
                ) : (
                  "Present"
                )}
              </p>
              <p className="mt-3 leading-relaxed text-base-content/80">
                {entry.summary}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Work;
