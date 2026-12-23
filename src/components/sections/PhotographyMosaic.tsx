import {
  MasonryScroller,
  useContainerPosition,
  usePositioner,
  useResizeObserver,
} from "masonic";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { Photo, PHOTOS } from "../../util/photoMap";
import Lightbox, { LightboxImage } from "../util/Lightbox";

interface PhotoCardProps {
  data: Photo;
  onOpen: (image: LightboxImage) => void;
}

function withArticle(word: string) {
  return /^[aeiou]/i.test(word) ? `an ${word}` : `a ${word}`;
}

function subscribeToResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getWindowWidth() {
  return window.innerWidth;
}

function PhotoCard({ data, onOpen }: PhotoCardProps) {
  const { src, title, type, date, location, width, height } = data;
  const alt = `${title}, ${withArticle(type.toLowerCase())}, photographed at ${location}`;

  return (
    <figure className="group">
      <button
        type="button"
        aria-label={`Enlarge: ${alt}`}
        aria-haspopup="dialog"
        onClick={() => onOpen({ src, alt, width, height })}
        className="block w-full cursor-zoom-in overflow-hidden rounded-3xl bg-base-200 shadow-sm"
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>
      <figcaption className="px-2 pt-3 pb-2">
        <p className="font-display text-lg font-bold">{title}</p>
        <p className="mt-0.5 text-sm font-semibold text-leaf">
          {type} · {location}
        </p>
        <p className="mt-0.5 text-sm text-base-content/75">{date}</p>
      </figcaption>
    </figure>
  );
}

function PhotographyMosaic() {
  const [open, setOpen] = useState<LightboxImage | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const windowWidth = useSyncExternalStore(subscribeToResize, getWindowWidth);
  const { offset, width } = useContainerPosition(containerRef, [windowWidth]);
  const positioner = usePositioner({
    width,
    columnWidth: 300,
    columnGutter: 28,
  });
  const resizeObserver = useResizeObserver(positioner);
  // A stable render function keeps Masonry from remounting every card when the lightbox opens.
  const renderCard = useCallback(
    ({ data }: { data: Photo }) => <PhotoCard data={data} onOpen={setOpen} />,
    [],
  );

  return (
    <>
      {/* Photos wait for the container's width, because cards measured at any
          other width leave stale heights that misplace them for a frame. */}
      <MasonryScroller
        items={width ? PHOTOS : []}
        containerRef={containerRef}
        offset={offset}
        height={window.innerHeight}
        positioner={positioner}
        resizeObserver={resizeObserver}
        render={renderCard}
        itemKey={(photo) => photo.filename}
        role="list"
        overscanBy={Infinity}
      />
      <Lightbox image={open} onClose={() => setOpen(null)} />
    </>
  );
}

export default PhotographyMosaic;
