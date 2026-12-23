import classNames from "classnames";
import { SOCIAL_LINKS } from "../../data/links";
import Icon from "./Icon";

interface SocialLinksProps {
  className?: string;
  linkClassName?: string;
}

function SocialLinks({ className, linkClassName }: SocialLinksProps) {
  return (
    <ul className={classNames("flex items-center gap-2", className)}>
      {SOCIAL_LINKS.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            className={classNames(
              "flex size-11 items-center justify-center rounded-full transition-colors duration-200",
              linkClassName,
            )}
          >
            <Icon icon={icon} size={5} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
