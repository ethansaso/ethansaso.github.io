import { LucideX } from "lucide-react";
import { MouseEvent, useEffect, useRef } from "react";
import Icon from "./Icon";

export interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface LightboxProps {
  /** The image to show, or null when the lightbox is closed. */
  image: LightboxImage | null;
  onClose: () => void;
}

/**
 * Shows an image large over a darkened page. It closes on Escape, on the close
 * button, or on a click anywhere outside the image.
 */
function Lightbox({ image, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (image && !dialog.open) dialog.showModal();
    if (!image && dialog.open) dialog.close();
  }, [image]);

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (!(event.target instanceof HTMLImageElement))
      event.currentTarget.close();
  }

  return (
    <dialog
      ref={ref}
      aria-label={image?.alt}
      onClose={onClose}
      onClick={handleClick}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 backdrop:bg-black/90 md:p-12"
    >
      {image && (
        <div className="flex size-full items-center justify-center">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className="h-auto max-h-full w-auto max-w-full rounded-2xl object-contain shadow-2xl transition duration-200 starting:scale-98 starting:opacity-50"
          />
        </div>
      )}
      <button
        type="button"
        aria-label="Close"
        className="absolute top-4 right-4 flex size-11 cursor-pointer items-center justify-center rounded-full bg-base-100/90 text-base-content transition-colors duration-200 hover:bg-base-100"
      >
        <Icon icon={LucideX} size={6} />
      </button>
    </dialog>
  );
}

export default Lightbox;
