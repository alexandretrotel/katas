import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect, Option } from "effect";

import * as k from "#kata/15-schema.ts";

const run = Effect.runPromise;
const ada = { name: "ada", age: 36 };

test("parseUser", () => {
  assert.deepEqual(k.parseUser(ada), ada);
  assert.throws(() => k.parseUser({ name: "ada" }));
  assert.throws(() => k.parseUser({ name: "ada", age: "36" }));
  assert.throws(() => k.parseUser(null));
});
test("parseUserOption", () => {
  assert.deepEqual(k.parseUserOption(ada), Option.some(ada));
  assert.ok(Option.isNone(k.parseUserOption({ name: 1, age: 36 })));
});
test("loadUser", async () => {
  assert.deepEqual(await run(k.loadUser(ada)), ada);
  assert.equal(await run(Effect.flip(k.loadUser("ada"))), "invalid user");
});
test("isRole", () => {
  assert.equal(k.isRole("admin"), true);
  assert.equal(k.isRole("member"), true);
  assert.equal(k.isRole("guest"), false);
  assert.equal(k.isRole(1), false);
});
test("parseTags", () => {
  assert.deepEqual(k.parseTags(["a", "b"]), ["a", "b"]);
  assert.deepEqual(k.parseTags([]), []);
  assert.throws(() => k.parseTags(["a", 1]));
  assert.throws(() => k.parseTags("a"));
});
test("parsePort", () => {
  assert.equal(k.parsePort(1), 1);
  assert.equal(k.parsePort(65535), 65535);
  for (const input of [0, 65536, 80.5, "80", Number.NaN]) {
    assert.throws(() => k.parsePort(input), `${input}`);
  }
});
test("parseCount", () => {
  assert.equal(k.parseCount("42"), 42);
  assert.equal(k.parseCount("1.5"), 1.5);
  assert.throws(() => k.parseCount("abc"));
  assert.throws(() => k.parseCount(42));
});
test("countToString", () => {
  assert.equal(k.countToString(42), "42");
});
