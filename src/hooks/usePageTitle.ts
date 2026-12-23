import { useEffect } from "react";

const SITE_NAME = "Ethan Saso";

/** Sets the document title, appending the site name to any page title. */
function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} - ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}

export default usePageTitle;
