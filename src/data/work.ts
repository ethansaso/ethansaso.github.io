import berkeleyLogo from "../assets/img/companies/berkeley.png";
import humrLogo from "../assets/img/companies/humr.png";
import radiantLogo from "../assets/img/companies/radiant.jpg";

export interface WorkDate {
  label: string;
  dateTime: string;
}

export interface WorkEntry {
  title: string;
  org: string;
  href: string;
  logo: string;
  /** Insets logos that run to their edges, so they fit inside the circle. */
  padLogo?: boolean;
  start: WorkDate;
  /** Omitted for ongoing positions, which display "Present". */
  end?: WorkDate;
  summary: string;
}

/** Jobs and schooling, newest first. */
export const WORK: WorkEntry[] = [
  {
    title: "Frontend Engineer",
    org: "Radiant",
    href: "https://www.radiantnuclear.com/",
    logo: radiantLogo,
    start: { label: "Mar 2026", dateTime: "2026-03" },
    summary:
      "I build collaborative tools, starting with a design engine for real-time dashboards that grew into a shared module for several apps, and a Google Docs-style editor that runs Python inline. I've also worked on telemetry visualization, live fleet tracking, and a new interface for a legacy database.",
  },
  {
    title: "Full-Stack Engineer",
    org: "Apteron",
    href: "https://www.apteron.org/",
    logo: humrLogo,
    padLogo: true,
    start: { label: "Oct 2024", dateTime: "2024-10" },
    end: { label: "Dec 2025", dateTime: "2025-12" },
    summary:
      "I designed and built interactive apps for drafting power system schematics and generating simulation reports. I also sped up older visualization tools and built a dashboard with role-based access and payments.",
  },
  {
    title: "B.S. Molecular Environmental Biology",
    org: "UC Berkeley",
    href: "https://www.berkeley.edu/",
    logo: berkeleyLogo,
    start: { label: "Fall 2020", dateTime: "2020" },
    end: { label: "Spring 2024", dateTime: "2024" },
    summary: "Minor in Computer Science.",
  },
];
