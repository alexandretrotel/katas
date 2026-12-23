// API: split("/") · startsWith · decodeURIComponent · new URL(path, base) · http.createServer
import http from "node:http";

type Params = Record<string, string>;
type Handler = (req: http.IncomingMessage, res: http.ServerResponse, params: Params) => void;
type Route = { method: string; pattern: string; handler: Handler };

// Compares a pattern with a path, part by part. A part that starts with ":" accepts anything.
// ("/users/:id", "/users/42") → { id: "42" }; ("/users", "/users") → {}; no match → null
export function matchPath(pattern: string, path: string): Params | null {
  const expected = pattern.split("/");
  const actual = path.split("/");
  if (expected.length !== actual.length) return null;
  const params: Params = {};
  for (const [i, part] of expected.entries()) {
    const value = actual[i] ?? "";
    if (part.startsWith(":")) params[part.slice(1)] = decodeURIComponent(value);
    else if (part !== value) return null;
  }
  return params;
}

export class Router {
  routes: Route[] = [];

  // Adds a route, and returns `this` so we can write router.add(...).add(...).
  add(method: string, pattern: string, handler: Handler): this {
    this.routes.push({ method, pattern, handler });
    return this;
  }

  // The first route with this method and this path: { handler, params }, or null.
  find(method: string | undefined, path: string): { handler: Handler; params: Params } | null {
    for (const route of this.routes) {
      const params = route.method === method ? matchPath(route.pattern, path) : null;
      if (params) return { handler: route.handler, params };
    }
    return null;
  }
}

// A server (do not call listen) that calls handler(req, res, params).
// Ignore the query string: "/users?page=2" → "/users". No route → status 404, with an empty body.
export function createServer(router: Pick<Router, "find">): http.Server {
  return http.createServer((req, res) => {
    const { pathname } = new URL(req.url ?? "/", "http://localhost");
    const route = router.find(req.method, pathname);
    if (route) route.handler(req, res, route.params);
    else res.writeHead(404).end();
  });
}
