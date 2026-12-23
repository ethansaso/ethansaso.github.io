import { Link } from "@tanstack/react-router";
import classNames from "classnames";
import { LucideArrowRight } from "lucide-react";
import { PHOTOS } from "../../util/photoMap";
import Icon from "../util/Icon";

const TEASER_FILENAMES = [
  "cnigra2.jpg",
  "lamproderma2.jpg",
  "tfurfuracea1.jpg",
];

const FRAME_CLASSES = [
  "rounded-pebble -rotate-2",
  "rounded-pebble-alt sm:mt-12 rotate-1",
  "rounded-pebble -rotate-1",
];

const teaserPhotos = TEASER_FILENAMES.flatMap(
  (filename) => PHOTOS.find((photo) => photo.filename === filename) ?? [],
);

function PhotoTeaser() {
  return (
    <section
      aria-labelledby="photos-heading"
      className="container mx-auto px-6 py-24 md:px-10"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <h2
            id="photos-heading"
            className="font-display text-4xl font-bold md:text-5xl"
          >
            The little guys
          </h2>
        </div>
        <Link
          to="/photography"
          className="flex w-fit shrink-0 items-center gap-2 rounded-full font-semibold text-leaf underline-offset-4 hover:underline"
        >
          Browse my photos
          <Icon icon={LucideArrowRight} size={4.5} />
        </Link>
      </div>
      <ul className="mt-14 grid gap-8 sm:grid-cols-3">
        {teaserPhotos.map((photo, i) => (
          <li key={photo.filename}>
            <img
              src={photo.src}
              alt={`${photo.title}, photographed at ${photo.location}`}
              loading="lazy"
              className={classNames(
                "aspect-[4/5] w-full object-cover shadow-lg",
                FRAME_CLASSES[i],
              )}
            />
            <p className="mt-4 text-center font-display text-lg font-bold">
              {photo.title}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PhotoTeaser;
