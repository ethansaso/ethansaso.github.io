import {
  faGithub,
  faLinkedin,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import type { LucideIcon } from "lucide-react";
import type { PathIcon } from "../components/util/Icon";
import INATURALIST from "../components/util/icons/inaturalist";

interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon | IconDefinition | PathIcon;
}

export const EMAIL = "ethansaso@berkeley.edu";

export const RESUME_URL =
  "https://www.dropbox.com/scl/fi/rotw4plvxf0f1pm052wa0/Resume-fs.pdf?rlkey=72zw043isf932qf6917cyz1y2&st=sjs48b95&dl=1";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ethansaso/",
    icon: faLinkedin,
  },
  { label: "GitHub", href: "https://github.com/ethansaso", icon: faGithub },
  {
    label: "iNaturalist",
    href: "https://www.inaturalist.org/people/ethansaso",
    icon: INATURALIST,
  },
];
