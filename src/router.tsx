import {
  createRootRoute,
  createRoute,
  createRouter,
  notFound,
} from "@tanstack/react-router";
import RootLayout from "./components/layout/RootLayout";
import Blog from "./components/pages/Blog";
import BlogPost from "./components/pages/BlogPost";
import Home from "./components/pages/Home";
import NotFound from "./components/pages/NotFound";
import Photography from "./components/pages/Photography";
import Projects from "./components/pages/Projects";
import Work from "./components/pages/Work";
import { getPost } from "./util/posts";

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});

const workRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/work",
  component: Work,
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  component: Projects,
});

const photographyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/photography",
  component: Photography,
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: Blog,
});

const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  component: BlogPost,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  workRoute,
  projectsRoute,
  photographyRoute,
  blogRoute,
  blogPostRoute,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
});
