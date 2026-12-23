import { Link } from "@tanstack/react-router";
import { LucideArrowRight } from "lucide-react";
import Icon from "../util/Icon";
import Wave from "../util/Wave";

function WorkTeaser() {
  return (
    <section aria-labelledby="work-heading" className="mt-16 text-base-200">
      <Wave />
      <div className="grain bg-base-200 text-base-content">
        <div className="container mx-auto grid items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-last lg:order-first">
            <div
              aria-hidden="true"
              className="rounded-pebble absolute -inset-6 -rotate-2 bg-primary/15"
            />
            <img
              src="/projects/kladosguide.png"
              alt="A prototype Klados guide that branches from the family Amanitaceae to its genera and species, with a photo at each step."
              width={1491}
              height={808}
              loading="lazy"
              className="relative w-full rounded-3xl border border-base-300 bg-base-100 shadow-lg"
            />
          </div>
          <div>
            <h2
              id="work-heading"
              className="font-display text-4xl font-bold md:text-5xl"
            >
              Klados
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-base-content/80">
              A free, community-oriented site for learning to identify
              organisms. It uses structured data to power visually rich
              descriptions, trait-based filtering, and lookalike comparisons.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/projects"
                className="btn btn-primary rounded-full px-6"
              >
                See all projects
                <Icon icon={LucideArrowRight} size={4.5} />
              </Link>
              <a
                href="https://klados.bio"
                className="btn rounded-full border-base-300 bg-base-100 px-6 hover:bg-base-300"
              >
                Visit klados.bio
              </a>
            </div>
          </div>
        </div>
      </div>
      <Wave flip />
    </section>
  );
}

export default WorkTeaser;
