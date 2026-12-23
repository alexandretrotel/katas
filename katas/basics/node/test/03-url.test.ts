import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/03-url.ts";

test("getParam", () => {
  assert.equal(k.getParam("https://x.dev/?page=2", "page"), "2");
  assert.equal(k.getParam("https://x.dev/", "page"), null);
});
test("getAllParams", () =>
  assert.deepEqual(k.getAllParams("https://x.dev/?tag=a&tag=b", "tag"), ["a", "b"]));
test("withParams", () =>
  assert.equal(
    k.withParams("https://x.dev/s", { q: "a b", page: 2 }),
    "https://x.dev/s?q=a+b&page=2",
  ));
test("resolveLink", () =>
  assert.equal(k.resolveLink("../b", "https://x.dev/docs/a/"), "https://x.dev/docs/b"));
test("isUrl", () => {
  assert.equal(k.isUrl("https://x.dev"), true);
  assert.equal(k.isUrl("not a url"), false);
});
test("toPath", () => assert.equal(k.toPath("file:///a/my%20app.js"), "/a/my app.js"));
test("toFileUrl", () => assert.equal(k.toFileUrl("/a/my app.js"), "file:///a/my%20app.js"));
