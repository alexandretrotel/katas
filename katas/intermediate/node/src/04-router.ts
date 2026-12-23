// API: split("/") · startsWith · decodeURIComponent · new URL(path, base) · http.createServer
import http from "node:http";

type Params = Record<string, string>;
type Handler = (req: http.IncomingMessage, res: http.ServerResponse, params: Params) => void;
type Route = { method: string; pattern: string; handler: Handler };

// Compares a pattern with a path, part by part. A part that starts with ":" accepts anything.
// ("/users/:id", "/users/42") → { id: "42" }; ("/users", "/users") → {}; no match → null
export function matchPath(pattern: string, path: string): Params | null {
  throw new Error("TODO");
}

export class Router {
  routes: Route[] = [];

  // Adds a route, and returns `this` so we can write router.add(...).add(...).
  add(method: string, pattern: string, handler: Handler): this {
    throw new Error("TODO");
  }

  // The first route with this method and this path: { handler, params }, or null.
  find(method: string | undefined, path: string): { handler: Handler; params: Params } | null {
    throw new Error("TODO");
  }
}

// A server (do not call listen) that calls handler(req, res, params).
// Ignore the query string: "/users?page=2" → "/users". No route → status 404, with an empty body.
export function createServer(router: Pick<Router, "find">): http.Server {
  throw new Error("TODO");
}
