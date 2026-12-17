import {
  faGithub,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import classNames from "classnames";
import { LucideBird } from "lucide-react";
import Icon from "../util/Icon";

interface FooterProps {
  devPortfolio: boolean;
}

const Footer = ({ devPortfolio }: FooterProps) => {
  return (
    <footer
      className={
        "h-auto footer w-full border-t border-neutral px-3 py-4" +
        (devPortfolio ? " bg-base-300 text-neutral-content" : "")
      }
    >
      <div
        className={classNames(
          "w-full container flex items-center justify-between px-7.5 2xl:px-32 mx-auto text-sm flex-wrap-reverse md:flex-nowrap",
        )}
      >
        <div className="md:flex-1 md:mr-auto">
          <div className="flex gap-2">
            ©<span>Ethan Saso</span>
          </div>
        </div>
        <ul
          className={classNames(
            "hidden md:flex border rounded-full px-3 py-2 gap-5 border-bline border-neutral text-base-content",
            { "bg-base-200": devPortfolio },
          )}
        >
          <li className="hover:scale-125 hover:text-sky-600 hover:mx-1 transition-[transform,margin] duration-200">
            <a href="https://www.linkedin.com/in/ethansaso/">
              <Icon icon={faLinkedin} size={3.5} />
            </a>
          </li>
          <li className="hover:scale-125 hover:text-cyan-900 hover:mx-1 transition-[transform,margin] duration-200">
            <a href="https://github.com/ethansaso">
              <Icon icon={faGithub} size={3.5} />
            </a>
          </li>
          <li className="hover:scale-125 hover:text-lime-600 hover:mx-1 transition-[transform,margin] duration-200">
            <a href="https://www.inaturalist.org/people/ethansaso">
              <Icon icon={LucideBird} size={4.5} />
            </a>
          </li>
          <li className="hover:scale-125 hover:text-red-500 hover:mx-1 transition-[transform,margin] duration-200">
            <a href="https://www.youtube.com/@ethansaso">
              <Icon icon={faYoutube} size={3.5} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
