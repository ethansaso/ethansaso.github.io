import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { LucideArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import Icon from "../../util/Icon";
import BadgeList from "./BadgeList";

export interface Project {
  title: string;
  /** A short line under the title, such as the project's role or lineage. */
  tagline: string;
  description: ReactNode;
  badges: string[];
  /** An image or other preview, shown in a 16:9 frame above the text. */
  media: ReactNode;
  siteUrl?: string;
  sourceUrl?: string;
}

function ProjectCard({
  title,
  tagline,
  description,
  badges,
  media,
  siteUrl,
  sourceUrl,
}: Project) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] border border-base-300 bg-base-100 shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="aspect-video overflow-hidden border-b border-base-300 bg-base-200">
        {media}
      </div>
      <div className="flex grow flex-col p-7 md:p-8">
        <h3 className="font-display text-3xl font-bold">{title}</h3>
        <p className="mt-1 text-sm font-semibold text-leaf">{tagline}</p>
        <div className="mt-4 flex grow flex-col gap-3 leading-relaxed text-base-content/80">
          {description}
        </div>
        <div className="mt-6">
          <BadgeList label={`${title} tech stack`} badges={badges} />
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          {siteUrl && (
            <a
              href={siteUrl}
              className="btn btn-sm btn-neutral rounded-full px-4"
            >
              Visit site<span className="sr-only"> for {title}</span>
              <Icon icon={LucideArrowUpRight} size={4} />
            </a>
          )}
          {sourceUrl && (
            <a
              href={sourceUrl}
              className="btn btn-sm rounded-full border-base-300 bg-base-100 px-4 hover:bg-base-200"
            >
              <Icon icon={faGithub} size={4} />
              GitHub<span className="sr-only"> repository for {title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
