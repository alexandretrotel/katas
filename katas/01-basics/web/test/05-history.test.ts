import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/05-history.ts";

beforeEach(() => history.pushState(null, "", "/"));

const goBack = async () => {
  const { promise, resolve } = Promise.withResolvers<unknown>();
  window.addEventListener("popstate", resolve, { once: true });
  history.back();
  await promise;
};

test("goTo", async () => {
  const { length } = history;
  k.goTo("/users/1", { scroll: 20 });
  assert.equal(location.pathname, "/users/1");
  assert.deepEqual(history.state, { scroll: 20 });
  assert.equal(history.length, length + 1);
  await goBack();
  assert.equal(location.pathname, "/");
});
test("setParam", () => {
  history.pushState({ scroll: 20 }, "", "/search?q=cat&page=1");
  const { length } = history;
  k.setParam("page", "2");
  assert.equal(location.href, "http://localhost/search?q=cat&page=2");
  assert.equal(history.length, length, "it added a page to the history");
  assert.deepEqual(history.state, { scroll: 20 });
});
test("onBack", async () => {
  const pages: unknown[] = [];
  history.pushState({ id: 1 }, "", "/one");
  history.pushState({ id: 2 }, "", "/two");
  const stop = k.onBack((path, state) => pages.push([path, state]));
  await goBack();
  assert.deepEqual(pages, [["/one", { id: 1 }]]);
  stop();
  await goBack();
  assert.equal(pages.length, 1, "the listener is still there");
});
test("isInternal", () => {
  assert.equal(k.isInternal("/about"), true);
  assert.equal(k.isInternal("http://localhost/about"), true);
  assert.equal(k.isInternal("https://x.dev"), false);
  assert.equal(k.isInternal("http://localhost.x.dev/"), false);
});
