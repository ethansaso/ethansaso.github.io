import { ReactNode } from "react";
import Fern from "./botanical/Fern";
import Leaf from "./botanical/Leaf";

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="rounded-pebble absolute top-8 right-0 hidden size-40 bg-secondary/20 md:block lg:right-10"
      />
      <Fern className="absolute top-4 right-4 hidden h-44 rotate-[18deg] text-primary/50 md:block lg:right-16" />
      <Leaf className="absolute top-32 right-36 hidden h-12 rotate-[-35deg] text-secondary md:block lg:right-56" />
      <div className="relative max-w-3xl pt-12 pb-10 md:pt-16 md:pb-14">
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        {children && (
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/80">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

export default PageHeader;
