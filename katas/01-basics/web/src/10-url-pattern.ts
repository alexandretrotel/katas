// API: new URLPattern({ pathname }) · pattern.test · pattern.exec · :name · * · groups

// Is it the page of a user? "https://x.dev/users/42" → true; "/users" or "/users/42/posts" → false
export function isUserPage(url: string): boolean {
  throw new Error("TODO");
}

// "https://x.dev/blog/2026/hello" → { year: "2026", slug: "hello" }; no match → null
// The year must have 4 digits.
export function readPost(url: string): { year: string; slug: string } | null {
  throw new Error("TODO");
}

// "https://x.dev/files/a/b.png" → "a/b.png"; another path → null
export function filePath(url: string): string | null {
  throw new Error("TODO");
}

// The name of the first route that matches, or "not-found".
// ([["home", "/"], ["user", "/users/:id"]], "https://x.dev/users/1") → "user"
export function findRoute(routes: [name: string, pathname: string][], url: string): string {
  throw new Error("TODO");
}
