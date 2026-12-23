import type { MDXContent } from "mdx/types";

export interface Post {
  slug: string;
  title: string;
  /** An ISO date such as `2026-12-18`. */
  date: string;
  summary?: string;
  /** Embed URL for a Spotify track, album, playlist or episode shown above the post. */
  spotify?: string;
  draft: boolean;
  Content: MDXContent;
}

interface PostModule {
  default: MDXContent;
  frontmatter?: Record<string, unknown>;
}

/** Matches a Spotify share link and captures what it links to, such as `track/5tojKRFiMxJowJlCIODDNq`. */
const SPOTIFY_LINK =
  /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?((?:track|album|playlist|episode|show)\/[A-Za-z0-9]+)/;

const modules = import.meta.glob<PostModule>("../content/blog/*.mdx", {
  eager: true,
});

/** Published posts, newest first. Drafts are included only in development. */
export const POSTS: Post[] = Object.entries(modules)
  .map(([path, mod]) => toPost(path, mod))
  .filter((post) => import.meta.env.DEV || !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

function toPost(
  path: string,
  { default: Content, frontmatter = {} }: PostModule,
): Post {
  const slug = path
    .split("/")
    .pop()!
    .replace(/\.mdx$/, "");
  const { title, date, summary, spotify, draft } = frontmatter;

  if (typeof title !== "string" || !title) {
    throw new Error(
      `Blog post "${slug}" needs a \`title\` in its frontmatter.`,
    );
  }
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(
      `Blog post "${slug}" needs a \`date\` in YYYY-MM-DD form in its frontmatter.`,
    );
  }

  const spotifyItem =
    typeof spotify === "string" ? SPOTIFY_LINK.exec(spotify)?.[1] : undefined;
  if (spotify !== undefined && !spotifyItem) {
    throw new Error(
      `Blog post "${slug}" has a \`spotify\` value that isn't an open.spotify.com share link.`,
    );
  }

  return {
    slug,
    title,
    date,
    summary: typeof summary === "string" ? summary : undefined,
    spotify: spotifyItem
      ? `https://open.spotify.com/embed/${spotifyItem}`
      : undefined,
    draft: draft === true,
    Content,
  };
}

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
