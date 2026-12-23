import { Link } from "@tanstack/react-router";
import { LucideArrowRight, LucideSprout } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import { formatPostDate, POSTS } from "../../util/posts";
import Icon from "../util/Icon";
import PageHeader from "../util/PageHeader";

function Blog() {
  usePageTitle("Blog");

  return (
    <div className="container mx-auto px-6 md:px-10">
      <PageHeader title="Field notes">
        <p>
          Writing on software, natural history, and the places they overlap.
        </p>
      </PageHeader>

      {POSTS.length === 0 ? (
        <div className="rounded-leaf grain flex max-w-3xl flex-col items-start gap-4 border border-dashed border-base-300 bg-base-200 p-10">
          <Icon icon={LucideSprout} size={8} className="text-leaf" />
          <h2 className="font-display text-2xl font-bold">Nothing here yet</h2>
          <p className="leading-relaxed text-base-content/80">
            The first post is still germinating. Check back soon.
          </p>
        </div>
      ) : (
        <ol className="flex max-w-3xl flex-col gap-6">
          {POSTS.map((post) => (
            <li key={post.slug}>
              <article className="group relative rounded-[2rem] border border-base-300 bg-base-100 p-8 shadow-sm transition-shadow duration-300 focus-within:shadow-lg hover:shadow-lg">
                <div className="flex flex-wrap items-center gap-3 text-sm text-base-content/75">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  {post.draft && (
                    <span className="badge badge-warning badge-sm">Draft</span>
                  )}
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold">
                  {/* The stretched pseudo-element makes the whole card clickable. */}
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="rounded-sm after:absolute after:inset-0 after:rounded-[2rem]"
                  >
                    {post.title}
                  </Link>
                </h2>
                {post.summary && (
                  <p className="mt-3 leading-relaxed text-base-content/80">
                    {post.summary}
                  </p>
                )}
                <p
                  aria-hidden="true"
                  className="mt-5 flex items-center gap-2 text-sm font-semibold text-leaf"
                >
                  Read post
                  <Icon
                    icon={LucideArrowRight}
                    size={4}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </p>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default Blog;
