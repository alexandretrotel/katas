import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/04-errors.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

const missing = Effect.fail(new k.NotFound({ id: 3 }));
const denied = Effect.fail(new k.Forbidden({ user: "root" }));
const ada: Effect.Effect<string, k.NotFound | k.Forbidden> = Effect.succeed("ada");

test("findUser", async () => {
  assert.equal(await run(k.findUser(1)), "ada");
  const notFound = await error(k.findUser(9));
  assert.ok(notFound instanceof k.NotFound);
  assert.equal(notFound.id, 9);
  const forbidden = await error(k.findUser(2));
  assert.ok(forbidden instanceof k.Forbidden);
  assert.equal(forbidden.user, "root");
});
test("orGuest", async () => {
  assert.equal(await run(k.orGuest(ada)), "ada");
  assert.equal(await run(k.orGuest(missing)), "guest");
  assert.equal(await run(k.orGuest(denied)), "guest");
});
test("recoverNotFound", async () => {
  assert.equal(await run(k.recoverNotFound(ada)), "ada");
  assert.equal(await run(k.recoverNotFound(missing)), "user 3");
  assert.ok((await error(k.recoverNotFound(denied))) instanceof k.Forbidden);
});
test("describe", async () => {
  assert.equal(await run(k.describe(ada)), "ada");
  assert.equal(await run(k.describe(missing)), "missing 3");
  assert.equal(await run(k.describe(denied)), "denied root");
});
test("tagOnly", async () => {
  assert.equal(await run(k.tagOnly(ada)), "ada");
  assert.equal(await error(k.tagOnly(missing)), "NotFound");
  assert.equal(await error(k.tagOnly(denied)), "Forbidden");
});
test("orZero", async () => {
  assert.equal(await run(k.orZero(Effect.succeed(4))), 4);
  assert.equal(await run(k.orZero(Effect.fail("no"))), 0);
});
test("status", async () => {
  assert.equal(await run(k.status(ada)), "ok");
  assert.equal(await run(k.status(missing)), "error");
});
