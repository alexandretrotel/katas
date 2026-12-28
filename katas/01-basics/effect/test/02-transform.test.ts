import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/02-transform.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

test("double", async () => {
  assert.equal(await run(k.double(Effect.succeed(21))), 42);
  assert.equal(await error(k.double(Effect.fail("no"))), "no");
});
test("parseHalf", async () => {
  assert.equal(await run(k.parseHalf("10")), 5);
  assert.equal(await error(k.parseHalf("abc")), "not a number: abc");
  assert.equal(await error(k.parseHalf("7")), "odd: 7");
});
test("quarterLabel", async () => {
  assert.equal(await run(k.quarterLabel("12")), "result: 3");
  assert.equal(await error(k.quarterLabel("10")), "odd: 5");
});
test("record", async () => {
  const seen: number[] = [];
  const effect = k.record(Effect.succeed(3), seen);
  assert.deepEqual(seen, []);
  assert.equal(await run(effect), 3);
  assert.deepEqual(seen, [3]);
  assert.equal(await error(k.record(Effect.fail("no"), seen)), "no");
  assert.deepEqual(seen, [3]);
});
test("done", async () => {
  assert.equal(await run(k.done(Effect.succeed(1))), "done");
  assert.equal(await error(k.done(Effect.fail("no"))), "no");
});
test("pair", async () => {
  assert.deepEqual(await run(k.pair(Effect.succeed(1), Effect.succeed("a"))), [1, "a"]);
});
test("add", async () => {
  assert.equal(await run(k.add(Effect.succeed(2), Effect.succeed(3))), 5);
  assert.equal(await error(k.add(Effect.succeed(2), Effect.fail("no"))), "no");
});
