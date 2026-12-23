import { Link } from "@tanstack/react-router";
import { LucideMenu, LucideX } from "lucide-react";
import { useEffect, useState } from "react";
import Icon from "../util/Icon";
import Logo from "../util/Logo";

export const NAV_LINKS = [
  { to: "/", label: "About" },
  { to: "/photography", label: "Photography" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/work", label: "Work" },
] as const;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-30 px-4 pt-4">
      <div className="container relative mx-auto flex items-center justify-between gap-4 rounded-full border border-base-300 bg-base-100/85 py-2 pr-3 pl-6 shadow-sm md:pr-4 md:pl-8 backdrop-blur-md">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-full py-1.5 pr-3"
          onClick={() => setMenuOpen(false)}
        >
          <Logo className="size-6 text-leaf transition-transform duration-300 group-hover:-rotate-6" />
          <span className="font-display text-lg font-bold">Ethan Saso</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  activeOptions={{ exact: to === "/" }}
                  className="block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 hover:bg-base-200 aria-[current=page]:bg-primary aria-[current=page]:text-primary-content"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="btn btn-ghost btn-circle md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon icon={menuOpen ? LucideX : LucideMenu} size={6} />
        </button>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-base-300 bg-base-100 p-3 shadow-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    activeOptions={{ exact: to === "/" }}
                    className="block rounded-2xl px-4 py-3 font-semibold hover:bg-base-200 aria-[current=page]:bg-primary aria-[current=page]:text-primary-content"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
