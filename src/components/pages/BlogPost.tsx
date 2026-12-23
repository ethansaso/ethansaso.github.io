import { getRouteApi, Link } from "@tanstack/react-router";
import { LucideArrowLeft } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";
import { formatPostDate } from "../../util/posts";
import Icon from "../util/Icon";

const routeApi = getRouteApi("/blog/$slug");

function BlogPost() {
  const { title, date, spotify, draft, Content } = routeApi.useLoaderData();
  usePageTitle(title);

  return (
    <article className="container mx-auto px-6 pt-12 md:px-10 md:pt-20">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/blog"
          className="flex w-fit items-center gap-2 rounded-full text-sm font-semibold text-leaf underline-offset-4 hover:underline"
        >
          <Icon icon={LucideArrowLeft} size={4} />
          All posts
        </Link>
        <header className="mt-10 mb-12 border-b border-base-300 pb-10">
          <div className="flex flex-wrap items-center gap-3 text-sm text-base-content/75">
            <time dateTime={date}>{formatPostDate(date)}</time>
            {draft && (
              <span className="badge badge-warning badge-sm">Draft</span>
            )}
          </div>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold md:text-5xl">
            {title}
          </h1>
        </header>
        {spotify && (
          <iframe
            src={spotify}
            title="Spotify player"
            width="100%"
            height="152"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="mb-12 rounded-xl border-0"
          />
        )}
        <div className="prose prose-lg max-w-none">
          <Content />
        </div>
      </div>
    </article>
  );
}

export default BlogPost;
