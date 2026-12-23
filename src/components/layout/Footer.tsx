import { Link } from "@tanstack/react-router";
import Logo from "../util/Logo";
import SocialLinks from "../util/SocialLinks";
import Wave from "../util/Wave";
import { NAV_LINKS } from "./Header";

function Footer() {
  return (
    <footer className="mt-24 text-base-200">
      <Wave />
      <div className="grain bg-base-200 text-base-content">
        <div className="container mx-auto flex flex-col gap-10 px-6 pt-10 pb-12 md:flex-row md:items-end md:justify-between md:px-10">
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              className="flex w-fit items-center gap-2.5 rounded-full"
            >
              <Logo className="size-7 text-leaf" />
              <span className="font-display text-xl font-bold">Ethan Saso</span>
            </Link>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                {NAV_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="underline-offset-4 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <SocialLinks
              className="-ml-3 md:-mr-3 md:ml-0"
              linkClassName="hover:bg-base-300"
            />
            <p className="text-sm">© {new Date().getFullYear()} Ethan Saso</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
