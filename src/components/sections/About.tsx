import { Link } from "@tanstack/react-router";
import chitonPhoto from "../../assets/img/scroller/3-chiton.jpg";
import chanterellePhoto from "../../assets/img/scroller/5-chanterelle.jpg";
import Fern from "../util/botanical/Fern";
import Leaf from "../util/botanical/Leaf";

function About() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="container mx-auto px-6 pt-20 pb-20 md:px-10 lg:pt-32 lg:pb-28"
    >
      <div className="grid items-center gap-20 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div className="max-w-xl">
          <h1
            id="intro-heading"
            className="font-display text-5xl font-extrabold md:text-6xl"
          >
            Ethan Saso
          </h1>
          <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-base-content/80">
            <p>
              Hey there! I'm a full-stack developer specializing in data-driven
              applications that intuitively model complex systems.
            </p>
            <p>
              I'm also a community scientist and educator. I've been
              mushrooming, botanizing, and tidepooling the PNW my whole life,
              always on the hunt for something new.
            </p>
            <p>
              My camera is my tool of choice for documenting biodiversity.{" "}
              <Link
                to="/photography"
                className="font-semibold text-leaf underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                Check out my photos!
              </Link>
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:order-first">
          <div
            aria-hidden="true"
            className="rounded-pebble absolute -inset-6 translate-x-6 translate-y-4 bg-secondary/20"
          />
          <Fern className="absolute -top-12 -left-10 h-48 -rotate-[24deg] text-primary/60" />
          <img
            src={chitonPhoto}
            alt="Ethan smiling at the tide pools at sunset, holding a large reddish chiton in both hands."
            width={720}
            height={900}
            fetchPriority="high"
            className="rounded-pebble-alt relative aspect-[4/5] w-4/5 object-cover shadow-lg shadow-neutral/15"
          />
          <img
            src={chanterellePhoto}
            alt="A hand holding two golden chanterelle mushrooms."
            width={670}
            height={894}
            className="rounded-pebble absolute right-0 -bottom-10 aspect-square w-[45%] rotate-6 border-6 border-base-100 object-cover shadow-lg shadow-neutral/15"
          />
          <Leaf className="absolute -bottom-14 left-[38%] h-14 rotate-[-120deg] text-primary" />
        </div>
      </div>
    </section>
  );
}

export default About;
