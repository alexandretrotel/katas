import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/r07-suspense.ts";

const caught = (fn: () => unknown): unknown => {
  try {
    return fn();
  } catch (e) {
    return e;
  }
};
test("use", async () => {
  const ok = Promise.resolve("data");
  assert.equal(
    caught(() => k.use(ok)),
    ok,
  );
  await ok;
  assert.equal(k.use(ok), "data");

  const ko = Promise.reject(new Error("404"));
  assert.equal(
    caught(() => k.use(ko)),
    ko,
  );
  await ko.catch(() => {});
  assert.throws(() => k.use(ko), /404/);
});
test("renderWithSuspense", async () => {
  const results = new Map<Promise<string>, string>();
  const read = (promise: Promise<string>) => {
    if (results.has(promise)) return results.get(promise);
    promise.then((v) => results.set(promise, v));
    throw promise;
  };
  const reviews = new Promise<string>((resolve) => setTimeout(resolve, 5, "3 reviews"));
  const screen: string[] = [];
  await k.renderWithSuspense(
    () => `<p>${read(reviews)}</p>`,
    "loading",
    (html) => screen.push(html),
  );
  assert.deepEqual(screen, ["loading", "<p>3 reviews</p>"]);
  await assert.rejects(
    k.renderWithSuspense(
      () => {
        throw new Error("bug");
      },
      "",
      () => {},
    ),
    /bug/,
  );
});
