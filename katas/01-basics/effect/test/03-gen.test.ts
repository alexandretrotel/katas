import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/03-gen.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

test("add", async () => {
  assert.equal(await run(k.add(Effect.succeed(2), Effect.succeed(3))), 5);
  assert.equal(await error(k.add(Effect.fail("no"), Effect.succeed(3))), "no");
});
test("divide", async () => {
  assert.equal(await run(k.divide(6, 3)), 2);
  assert.equal(await error(k.divide(6, 0)), "division by zero");
});
test("total", async () => {
  assert.equal(await run(k.total(["tea", "cake", "tea"])), 11);
  assert.equal(await run(k.total([])), 0);
  assert.equal(await error(k.total(["tea", "wine", "beer"])), "unknown item: wine");
});
test("affordable", async () => {
  assert.equal(await run(k.affordable("cake", 5)), 5);
  assert.equal(await run(k.affordable("soup", 5)), 0);
  assert.equal(await error(k.affordable("wine", 5)), "unknown item: wine");
});
test("firstAbove", async () => {
  const ran: number[] = [];
  const give = (n: number) => Effect.sync(() => (ran.push(n), n));
  assert.equal(await run(k.firstAbove([give(1), give(5), give(9)], 3)), 5);
  assert.deepEqual(ran, [1, 5]);
  assert.equal(await error(k.firstAbove([give(1), give(2)], 3)), "none");
});
