import { faGithub } from "@fortawesome/free-brands-svg-icons";
import usePageTitle from "../../hooks/usePageTitle";
import FeaturedProject from "../sections/projects/FeaturedProject";
import ProjectCard, { Project } from "../sections/projects/ProjectCard";
import ToastPreview from "../sections/projects/ToastPreview";
import Icon from "../util/Icon";
import PageHeader from "../util/PageHeader";

const MEDIA_CLASS = "size-full object-cover object-top";

const PROJECTS: Project[] = [
  {
    title: "TaxoKeys",
    tagline: "An earlier iteration of Klados",
    description: (
      <p>
        My first exploration into generating taxonomic keys and visual
        flowcharts for biological classification algorithmically.
      </p>
    ),
    badges: [
      "React",
      "React Native",
      "Python",
      "Express",
      "MongoDB",
      "Node.js",
      "DigitalOcean",
    ],
    media: (
      <img
        src="/projects/taxokeys-mosaic.png"
        alt="A grid of TaxoKeys cards for slime molds such as Craterium, Didymium, Fuligo, and Physarum, each labeled with its rank."
        width={867}
        height={522}
        loading="lazy"
        className={MEDIA_CLASS}
      />
    ),
    siteUrl: "https://taxokeys.org",
  },
  {
    title: "headless-toast",
    tagline: "A tiny React library",
    description: (
      <p>
        A headless toast state manager for React, built on Zustand. I was
        frustrated with the lack of simple tooling for triggering toasts, so I
        built an imperative API.
      </p>
    ),
    badges: ["TypeScript", "React", "Zustand"],
    media: <ToastPreview />,
    sourceUrl: "https://github.com/ethansaso/headless-toast",
  },
  {
    title: "Cal Men's Volleyball",
    tagline: "Official team website",
    description: (
      <p>
        The official site for UC Berkeley's Men's Club Volleyball team, built so
        teammates with little technical experience can update and maintain it
        themselves.
      </p>
    ),
    badges: ["React", "JavaScript", "SCSS", "Bootstrap", "GitHub Pages"],
    media: (
      <img
        src="/projects/volleygif.gif"
        alt="The Cal Men's Volleyball site header, with the Cal logo over a player mid-jump."
        width={897}
        height={642}
        loading="lazy"
        className="size-full object-cover object-center"
      />
    ),
    siteUrl: "https://ethansaso.github.io/cal-mens-volleyball",
  },
  {
    title: "WebRecon2",
    tagline: "Co-developed subdomain enumeration tool",
    description: (
      <>
        <p>
          A Go command-line tool that automates subdomain enumeration workflows.
          It runs a slew of OSS tools to generate and verify subdomains for
          automated scanning.
        </p>
      </>
    ),
    badges: ["Go", "Amass", "Subfinder", "PureDNS", "dnsgen"],
    media: (
      <img
        src="/projects/wrgif.gif"
        alt="A terminal recording that builds WebRecon2 and runs it against starbucks.com, starting Subfinder and Amass and reporting how many subdomains they found."
        width={800}
        height={494}
        loading="lazy"
        className={MEDIA_CLASS}
      />
    ),
    sourceUrl: "https://github.com/sammooredev/WebRecon2",
  },
];

function Projects() {
  usePageTitle("Projects");

  return (
    <div className="container mx-auto px-6 md:px-10">
      <PageHeader title="Things I've built">
        <p>
          I like building software that helps people understand, classify, and
          care for the world around them, and that makes sense to anyone who
          opens it, whatever their background.
        </p>
      </PageHeader>

      <FeaturedProject />

      <section aria-labelledby="more-projects-heading" className="mt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            id="more-projects-heading"
            className="font-display text-4xl font-bold"
          >
            More projects
          </h2>
          <a
            href="https://github.com/ethansaso"
            className="flex w-fit items-center gap-2 rounded-full font-semibold text-leaf underline-offset-4 hover:underline"
          >
            <Icon icon={faGithub} size={4.5} />
            Everything else on GitHub
          </a>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
