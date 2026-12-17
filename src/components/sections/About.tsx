import classNames from "classnames";
import { useState } from "react";
import companiesBerkeley from "../../assets/img/companies/berkeley.png";
import companiesHUMR from "../../assets/img/companies/humr.png";
import companiesRadiant from "../../assets/img/companies/radiant.jpg";
import useWindowSize from "../../hooks/useWindowSize";
import ArrowListItem from "../util/ArrowListItem";
import Card from "../util/Card";
import ExperienceItem, { Experience } from "./about/ExperienceItem";

const EXPERIENCES: Experience[] = [
  {
    name: "Radiant",
    href: "https://www.radiantnuclear.com/",
    logo: companiesRadiant,
    logoAlt: "Radiant Logo",
    start: { label: "Mar 2026", dateTime: "2026-03" },
    details: ["Frontend Engineer"],
  },
  {
    name: "Apteron",
    href: "https://www.apteron.org/",
    logo: companiesHUMR,
    logoAlt: "Apteron Logo",
    padLogo: true,
    logoBackdrop: true,
    start: { label: "Oct 2024", dateTime: "2024-10" },
    end: { label: "Dec 2025", dateTime: "2025-12" },
    details: ["Full-Stack Engineer"],
  },
  {
    name: "UC Berkeley",
    href: "https://www.berkeley.edu/",
    logo: companiesBerkeley,
    logoAlt: "UC Berkeley Logo",
    start: { label: "Fall 2020", dateTime: "2020" },
    end: { label: "Spring 2024", dateTime: "2024" },
    details: [
      "B.S. Molecular Environmental Biology",
      "Minor in Computer Science",
    ],
  },
];

const SKILLS = [
  "TypeScript",
  "React",
  "Node.js",
  "TanStack",
  "Python",
  "CSS (Tailwind)",
  "Go",
  "PostgreSQL",
];

const About = () => {
  const { width } = useWindowSize();
  const [readMoreClicked, setReadMoreClicked] = useState(false);

  const showReadMore = width < 640 && !readMoreClicked;

  const handleReadMoreClicked = () => {
    setReadMoreClicked(true);
  };

  return (
    <section
      id="about"
      className="container flex flex-col gap-8 mx-auto px-7.5 2xl:px-32 mb-48"
    >
      <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">
        <Card title="About me" className="flex-1">
          <div
            className={classNames(
              "text-md leading-normal font-medium text-neutral-content",
              { "max-h-80 overflow-hidden": showReadMore },
            )}
          >
            <p className="mb-4">
              Hi! I'm Ethan, a software engineer passionate about building
              accessible, impactful tools with code.
            </p>
            <p className="mb-4">
              Growing up mushroom hunting in California's diverse landscapes, I
              developed an early appreciation for interconnected systems. I
              initially carried that fascination into biology at UC Berkeley.
              However, once I was introduced to programming through
              bioinformatics coursework, I found myself increasingly drawn to
              software as a way to design and model ideas.
            </p>
            <p className="mb-4">
              I went on to explore topics ranging from digital circuit design to
              database architecture, ultimately settling on full-stack
              development as a way to build universally accessible applications
              that address real-world problems.
            </p>
            <p>
              When I'm not programming, you can find me out in the hills and/or
              behind a camera lens. Feel free to check out my photography
              portfolio using the switch in the upper right corner!
            </p>
          </div>
          {showReadMore && (
            <div className="absolute bottom-0 left-0 flex justify-center w-full">
              <button
                onClick={handleReadMoreClicked}
                className="glass-high px-4 py-1.5 mb-8 rounded-full border border-neutral text-sm z-10 shadow-black/20 shadow-xl hover:scale-105 transition-all duration-200"
              >
                Read more
              </button>
              <div className="absolute w-full h-36 bottom-0 bg-linear-to-t from-base-100 from-20% to-transparent z-1" />
            </div>
          )}
        </Card>
        <Card title="Education & Experience" className="xl:w-4/12">
          <ol className="flex flex-col gap-7 mt-2">
            {EXPERIENCES.map((experience) => (
              <ExperienceItem
                key={`${experience.name}-${experience.start.dateTime}`}
                {...experience}
              />
            ))}
          </ol>
        </Card>
      </div>
      <Card title="Skills">
        <p className="mb-4 text-neutral-content font-medium">
          I primarily work with open-source tools and frameworks that support
          long-term maintainability and public collaboration. Some of the
          technologies I particularly enjoy:
        </p>
        <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SKILLS.map((skill) => (
            <ArrowListItem key={skill}>{skill}</ArrowListItem>
          ))}
        </ul>
      </Card>
    </section>
  );
};

export default About;
