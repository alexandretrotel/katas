import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/10-url-pattern.ts";

test("isUserPage", () => {
  assert.equal(k.isUserPage("https://x.dev/users/42"), true);
  assert.equal(k.isUserPage("https://x.dev/users/42?tab=1"), true);
  assert.equal(k.isUserPage("https://x.dev/users"), false);
  assert.equal(k.isUserPage("https://x.dev/users/42/posts"), false);
});
test("readPost", () => {
  assert.deepEqual(k.readPost("https://x.dev/blog/2026/hello"), { year: "2026", slug: "hello" });
  assert.equal(k.readPost("https://x.dev/blog/new/hello"), null);
  assert.equal(k.readPost("https://x.dev/blog/2026"), null);
});
test("filePath", () => {
  assert.equal(k.filePath("https://x.dev/files/a/b.png"), "a/b.png");
  assert.equal(k.filePath("https://x.dev/images/a.png"), null);
});
test("findRoute", () => {
  const routes: [string, string][] = [
    ["home", "/"],
    ["new-user", "/users/new"],
    ["user", "/users/:id"],
  ];
  const find = (path: string) => k.findRoute(routes, `https://x.dev${path}`);
  assert.deepEqual(["/", "/users/new", "/users/1", "/x"].map(find), [
    "home",
    "new-user",
    "user",
    "not-found",
  ]);
});
