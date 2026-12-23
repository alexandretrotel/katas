// API: split("/") · startsWith · decodeURIComponent · new URL(path, base) · http.createServer
import http from "node:http";

// Compares a pattern with a path, part by part. A part that starts with ":" accepts anything.
// ("/users/:id", "/users/42") → { id: "42" }; ("/users", "/users") → {}; no match → null
export function matchPath(pattern, path) {
  const expected = pattern.split("/");
  const actual = path.split("/");
  if (expected.length !== actual.length) return null;
  const params = {};
  for (const [i, part] of expected.entries()) {
    if (part.startsWith(":")) params[part.slice(1)] = decodeURIComponent(actual[i]);
    else if (part !== actual[i]) return null;
  }
  return params;
}

export class Router {
  routes = []; // { method, pattern, handler }

  // Adds a route, and returns `this` so we can write router.add(...).add(...).
  add(method, pattern, handler) {
    this.routes.push({ method, pattern, handler });
    return this;
  }

  // The first route with this method and this path: { handler, params }, or null.
  find(method, path) {
    for (const route of this.routes) {
      const params = route.method === method && matchPath(route.pattern, path);
      if (params) return { handler: route.handler, params };
    }
    return null;
  }
}

// A server (do not call listen) that calls handler(req, res, params).
// Ignore the query string: "/users?page=2" → "/users". No route → status 404, with an empty body.
export function createServer(router) {
  return http.createServer((req, res) => {
    const { pathname } = new URL(req.url, "http://localhost");
    const route = router.find(req.method, pathname);
    if (route) return route.handler(req, res, route.params);
    res.writeHead(404).end();
  });
}
