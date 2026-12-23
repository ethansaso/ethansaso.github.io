import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { LucideArrowUpRight } from "lucide-react";
import Leaf from "../../util/botanical/Leaf";
import Sprig from "../../util/botanical/Sprig";
import Icon from "../../util/Icon";
import BadgeList from "./BadgeList";

const KLADOS_STACK = [
  "React",
  "TanStack Start",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Drizzle ORM",
  "Vite",
];

const KLADOS_FEATURES = [
  "Species pages describe organisms feature by feature, and underlined terms open definitions from a shared glossary.",
  "You can filter species by traits you can see, like color, shape, and size, and compare lookalikes side by side.",
  "Approved curators write the descriptions and cite their sources, with links out to iNaturalist and GBIF.",
  "Visual-first identification guides, an alternative to dichotomous keys, are in development.",
];

/** Showcases Klados with its description, stack, and a screenshot. */
function FeaturedProject() {
  return (
    <section aria-labelledby="klados-heading">
      <div className="rounded-leaf grain relative overflow-hidden border border-base-300 bg-base-200 text-base-content">
        <div
          aria-hidden="true"
          className="absolute -right-28 -bottom-40 size-[26rem] rounded-full bg-primary/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -bottom-24 size-64 rounded-full border-2 border-primary/20"
        />
        <Sprig className="absolute -top-8 -left-8 h-52 rotate-[150deg] text-primary/15" />
        <div className="relative grid items-center gap-12 p-8 md:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-16">
          <div>
            <h2
              id="klados-heading"
              className="font-display text-5xl font-bold md:text-6xl"
            >
              Klados
            </h2>
            <p className="mt-6 text-xl leading-relaxed">
              A free, community-oriented platform for learning to identify
              organisms, built on structured data for rich visuals.
            </p>
            <ul className="mt-6 flex flex-col gap-3 leading-relaxed text-base-content/80">
              {KLADOS_FEATURES.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Leaf className="mt-1 h-4 shrink-0 rotate-[35deg] text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <BadgeList label="Klados tech stack" badges={KLADOS_STACK} />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://klados.bio"
                className="btn btn-primary rounded-full px-6"
              >
                Visit klados.bio
                <Icon icon={LucideArrowUpRight} size={4.5} />
              </a>
              <a
                href="https://github.com/ethansaso/klados"
                className="btn rounded-full border-base-300 bg-base-100 px-6 hover:bg-base-300"
              >
                <Icon icon={faGithub} size={4.5} />
                Source on GitHub
              </a>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="rounded-pebble-alt absolute -inset-6 rotate-2 bg-secondary/30"
            />
            <img
              src="/projects/kladosguide.png"
              alt="A prototype Klados guide that branches from the family Amanitaceae to the genera Amanita and Limacella, then to species, with a photo and distinguishing characters such as cap color at each split."
              width={1491}
              height={808}
              className="relative w-full rounded-3xl border border-base-300 bg-base-100 shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;
