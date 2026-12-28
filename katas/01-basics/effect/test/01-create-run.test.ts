import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/01-create-run.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

test("increment", async () => {
  assert.equal(await run(k.increment(1)), 2);
});
test("failEmpty", async () => {
  assert.equal(await error(k.failEmpty()), "empty");
});
test("lazy", async () => {
  let calls = 0;
  const effect = k.lazy(() => ++calls);
  assert.equal(calls, 0);
  assert.equal(await run(effect), 1);
  assert.equal(await run(effect), 2);
});
test("parseJson", async () => {
  assert.deepEqual(await run(k.parseJson('{"port":3000}')), { port: 3000 });
  assert.equal(await error(k.parseJson("{port")), "invalid json");
});
test("fromPromise", async () => {
  let calls = 0;
  const effect = k.fromPromise(async () => ++calls);
  assert.equal(calls, 0);
  assert.equal(await run(effect), 1);
});
test("fromRiskyPromise", async () => {
  assert.equal(await run(k.fromRiskyPromise(async () => "page")), "page");
  const failing = k.fromRiskyPromise(() => Promise.reject(new Error("offline")));
  assert.equal(await error(failing), "offline");
});
test("run", () => {
  assert.equal(k.run(Effect.succeed(7)), 7);
});
test("runAsync", async () => {
  const promise = k.runAsync(Effect.promise(async () => "later"));
  assert.ok(promise instanceof Promise);
  assert.equal(await promise, "later");
  await assert.rejects(k.runAsync(Effect.fail("no")));
});
