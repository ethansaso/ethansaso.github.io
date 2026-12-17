import classNames from "classnames";
import { ReactNode } from "react";

interface CardProps {
  title: string;
  className?: string;
  children: ReactNode;
}

function Card({ title, className, children }: CardProps) {
  return (
    <div
      className={classNames(
        "card card-lg border border-neutral bg-base-100",
        className
      )}
    >
      <div className="card-body">
        <h1 className="card-title text-2xl font-bold mb-4">{title}</h1>
        {children}
      </div>
    </div>
  );
}

export default Card;
