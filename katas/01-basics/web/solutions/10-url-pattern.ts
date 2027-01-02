// API: new URLPattern({ pathname }) · pattern.test · pattern.exec · :name · * · groups

// Is it the page of a user? "https://x.dev/users/42" → true; "/users" or "/users/42/posts" → false
export function isUserPage(url: string): boolean {
  return new URLPattern({ pathname: "/users/:id" }).test(url);
}

// "https://x.dev/blog/2026/hello" → { year: "2026", slug: "hello" }; no match → null
// The year must have 4 digits.
export function readPost(url: string): { year: string; slug: string } | null {
  const match = new URLPattern({ pathname: "/blog/:year(\\d{4})/:slug" }).exec(url);
  const { year, slug } = match?.pathname.groups ?? {};
  return year && slug ? { year, slug } : null;
}

// "https://x.dev/files/a/b.png" → "a/b.png"; another path → null
export function filePath(url: string): string | null {
  return new URLPattern({ pathname: "/files/*" }).exec(url)?.pathname.groups[0] ?? null;
}

// The name of the first route that matches, or "not-found".
// ([["home", "/"], ["user", "/users/:id"]], "https://x.dev/users/1") → "user"
export function findRoute(routes: [name: string, pathname: string][], url: string): string {
  const route = routes.find(([, pathname]) => new URLPattern({ pathname }).test(url));
  return route?.[0] ?? "not-found";
}
