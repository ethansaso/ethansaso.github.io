import { LucideArrowRight } from "lucide-react";
import Icon from "./Icon";
import { ReactNode } from "react";

function ArrowListItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 group">
      <Icon
        icon={LucideArrowRight}
        size={4.5}
        className="text-primary group-hover:translate-x-1 transition"
      />
      {children}
    </li>
  );
}

export default ArrowListItem;
