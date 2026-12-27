import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./styles.css";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  notFound,
  redirect,
  RouterProvider,
  useParams,
} from "@tanstack/react-router";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { getAnswer, getProgress } from "./api.ts";
import { loadDocs, loadHints } from "./docs.ts";
import { KataPage } from "./kata.tsx";
import { Layout } from "./layout.tsx";
import { loadOriginal, loadTests } from "./sources.ts";
import { loadHighlighter } from "./tokens.ts";

const rootRoute = createRootRoute({
  loader: getProgress,
  component: function Root() {
    const id = useParams({ strict: false })._splat;
    const current = KATAS.find((kata) => kata.id === id);
    return <Layout done={rootRoute.useLoaderData()} current={current} />;
  },
  errorComponent: ({ error }) => <p className="message">{String(error)}</p>,
  notFoundComponent: () => (
    <p className="message">
      This kata does not exist. <Link to="/">Go to your next kata</Link>
    </p>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  loader: async () => {
    const done = await getProgress();
    const kata = KATAS.find(({ id }) => !done.includes(id)) ?? KATAS[0];
    if (kata) throw redirect({ to: "/$", params: { _splat: kata.id } });
  },
});

const kataRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/$",
  gcTime: 0,
  loader: async ({ params }) => {
    const kata = KATAS.find(({ id }) => id === params._splat);
    if (!kata) throw notFound();
    const [original, answer, docs, tests, hints] = await Promise.all([
      loadOriginal(kata.file),
      getAnswer(kata.id),
      loadDocs(kata.id),
      loadTests(kata.file),
      loadHints(kata.id),
      loadHighlighter(),
    ]);
    return { kata, original, answer, docs, tests, hints };
  },
  component: function Kata() {
    const data = kataRoute.useLoaderData();
    return <KataPage key={data.kata.id} {...data} done={rootRoute.useLoaderData()} />;
  },
});

const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, kataRoute]),
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const root = document.getElementById("root");
if (root)
  createRoot(root).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
