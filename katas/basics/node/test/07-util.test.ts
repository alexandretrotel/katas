import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/07-util.ts";

test("toPromise", async () => {
  const double = k.toPromise<number, number>((n, cb) =>
    n < 0 ? cb(new Error("negative")) : cb(null, n * 2),
  );
  assert.equal(await double(4), 8);
  await assert.rejects(double(-1), /negative/);
});
test("same", () => {
  assert.equal(k.same({ a: [1] }, { a: [1] }), true);
  assert.equal(k.same({ a: [1] }, { a: ["1"] }), false);
});
test("show", () => assert.match(k.show({ a: { b: { c: { d: { e: "bottom" } } } } }), /bottom/));
test("message", () =>
  assert.equal(k.message("%s is %d years old", "Ann", 30), "Ann is 30 years old"));
test("withoutColors", () => assert.equal(k.withoutColors("\x1b[31merror\x1b[0m"), "error"));
