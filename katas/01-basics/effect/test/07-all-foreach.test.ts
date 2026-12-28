import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect, Result } from "effect";

import * as k from "#kata/07-all-foreach.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

function tracker() {
  const state = { running: 0, most: 0 };
  const load = (id: number) =>
    Effect.gen(function* () {
      state.most = Math.max(state.most, ++state.running);
      yield* Effect.sleep("5 millis");
      state.running--;
      return id * 10;
    });
  return { state, load };
}

test("both", async () => {
  assert.deepEqual(await run(k.both(Effect.succeed(1), Effect.succeed("a"))), [1, "a"]);
  assert.equal(await error(k.both(Effect.succeed(1), Effect.fail("no"))), "no");
});
test("profile", async () => {
  const profile = await run(k.profile(Effect.succeed("ada"), Effect.succeed(36)));
  assert.deepEqual(profile, { name: "ada", age: 36 });
});
test("loadAll", async () => {
  const { state, load } = tracker();
  assert.deepEqual(await run(k.loadAll([1, 2, 3], load)), [10, 20, 30]);
  assert.equal(state.most, 1);
});
test("loadAllWithLimit", async () => {
  const { state, load } = tracker();
  assert.deepEqual(
    await run(k.loadAllWithLimit([1, 2, 3, 4, 5, 6], load, 2)),
    [10, 20, 30, 40, 50, 60],
  );
  assert.equal(state.most, 2);
});
test("settle", async () => {
  const ran: number[] = [];
  const give = (n: number) => Effect.sync(() => (ran.push(n), n));
  const results = await run(k.settle([give(1), Effect.fail("no"), give(3)]));
  assert.deepEqual(results, [Result.succeed(1), Result.fail("no"), Result.succeed(3)]);
  assert.deepEqual(ran, [1, 3]);
});
test("split", async () => {
  const check = (n: number) => (n % 2 === 0 ? Effect.succeed(n) : Effect.fail(`odd: ${n}`));
  assert.deepEqual(await run(k.split([1, 2, 3, 4], check)), [
    [2, 4],
    ["odd: 1", "odd: 3"],
  ]);
});
test("firstOk", async () => {
  const ran: string[] = [];
  const ok = (name: string) => Effect.sync(() => (ran.push(name), name));
  assert.equal(await run(k.firstOk([Effect.fail("a"), ok("b"), ok("c")])), "b");
  assert.deepEqual(ran, ["b"]);
  assert.equal(await error(k.firstOk([Effect.fail("a"), Effect.fail("b")])), "b");
});
