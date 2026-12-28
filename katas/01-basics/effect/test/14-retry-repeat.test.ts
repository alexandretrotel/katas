import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/14-retry-repeat.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

// Fails `failures` times with the error, then succeeds with the number of runs.
function flaky<E>(failures: number, makeError: () => E) {
  const state = { runs: 0 };
  const effect = Effect.suspend(() =>
    ++state.runs > failures ? Effect.succeed(state.runs) : Effect.fail(makeError()),
  );
  return { state, effect };
}

test("retryThree", async () => {
  assert.equal(await run(k.retryThree(flaky(3, () => "no").effect)), 4);
  const { state, effect } = flaky(10, () => "no");
  assert.equal(await error(k.retryThree(effect)), "no");
  assert.equal(state.runs, 4);
});
test("retryWithBackoff", async () => {
  const started = performance.now();
  assert.equal(await run(k.retryWithBackoff(flaky(3, () => "no").effect)), 4);
  assert.ok(performance.now() - started >= 6, "it must wait 1 + 2 + 4 ms");
  const { state, effect } = flaky(10, () => "no");
  assert.equal(await error(k.retryWithBackoff(effect)), "no");
  assert.equal(state.runs, 4);
});
test("retryBusy", async () => {
  assert.equal(await run(k.retryBusy(flaky(2, () => new k.Busy()).effect)), 3);
  const broken = flaky<k.Busy | k.Broken>(2, () => new k.Broken());
  assert.ok((await error(k.retryBusy(broken.effect))) instanceof k.Broken);
  assert.equal(broken.state.runs, 1);
  const busy = flaky(10, () => new k.Busy());
  assert.ok((await error(k.retryBusy(busy.effect))) instanceof k.Busy);
  assert.equal(busy.state.runs, 6);
});
test("retryOr", async () => {
  assert.equal(await run(k.retryOr(flaky(2, () => "no").effect, -1)), 3);
  const { state, effect } = flaky(10, () => "no");
  assert.equal(await run(k.retryOr(effect, -1)), -1);
  assert.equal(state.runs, 3);
});
test("again", async () => {
  let runs = 0;
  const effect = Effect.sync(() => ++runs);
  assert.equal(await run(k.again(effect, 3)), undefined);
  assert.equal(runs, 4);
});
test("poll", async () => {
  let runs = 0;
  await run(k.poll(Effect.sync(() => ++runs >= 5)));
  assert.equal(runs, 5);
});
