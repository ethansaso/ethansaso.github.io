import { Outlet, useLocation } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import Footer from "./Footer";
import Header from "./Header";

const SITE_URL = "https://ethansaso.github.io";

function RootLayout() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", SITE_URL + pathname);

    // Moving focus on client-side navigation lets screen readers announce the new page.
    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <div className="grain flex min-h-dvh flex-col overflow-x-clip bg-base-100 text-base-content">
      <a
        href="#main"
        className="btn btn-neutral btn-sm fixed top-3 left-3 z-50 -translate-y-20 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="grow outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default RootLayout;
