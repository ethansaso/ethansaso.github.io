import { LucideCheck, LucideX } from "lucide-react";
import Icon from "../../util/Icon";

/** Shows a `toast()` call above the notification it produces. */
function ToastPreview() {
  return (
    <div
      role="img"
      aria-label='Calling toast with the title "Saved" and the success variant shows a "Saved" notification with a check mark and a shrinking auto-dismiss timer.'
      className="grain relative flex size-full flex-col items-center justify-center gap-3 overflow-hidden bg-base-200 p-6"
    >
      <div
        aria-hidden="true"
        className="absolute -top-16 -left-16 size-48 rounded-full bg-secondary/20"
      />
      <div
        aria-hidden="true"
        className="absolute -right-10 -bottom-12 size-40 rounded-full border-2 border-primary/20"
      />
      <code className="relative rounded-full bg-neutral px-4 py-2 font-mono text-[0.7rem] whitespace-nowrap text-neutral-content shadow-sm sm:text-sm">
        toast({"{"} title: <span className="text-accent">"Saved"</span>,
        variant: <span className="text-accent">"success"</span> {"}"});
      </code>
      <svg
        viewBox="0 0 40 48"
        className="relative h-10 text-primary"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 4 C 30 14 6 26 20 40" strokeDasharray="4 5" />
        <path d="M13 34 L 20 41 L 27 35" />
      </svg>
      <div className="relative w-64 overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-lg motion-safe:animate-toast-in sm:w-72">
        <div className="flex items-center gap-3 p-3.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
            <Icon icon={LucideCheck} size={5} strokeWidth={3} />
          </span>
          <p className="font-display text-lg font-bold">Saved</p>
          <Icon
            icon={LucideX}
            size={4}
            className="ml-auto text-base-content/50"
          />
        </div>
        <div className="h-1.5 bg-primary/15">
          <div className="h-full origin-left bg-primary motion-safe:animate-toast-timer" />
        </div>
      </div>
    </div>
  );
}

export default ToastPreview;
