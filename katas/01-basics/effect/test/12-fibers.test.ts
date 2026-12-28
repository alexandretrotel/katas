import assert from "node:assert/strict";
import { test } from "node:test";

import { Deferred, Effect, Fiber } from "effect";

import * as k from "#kata/12-fibers.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));
const after = <A>(millis: number, value: A) => Effect.sleep(millis).pipe(Effect.as(value));

test("inBackground", async () => {
  assert.equal(await run(k.inBackground(after(5, "a"))), "a");
  assert.equal(await error(k.inBackground(Effect.fail("no"))), "no");
});
test("together", async () => {
  const started = performance.now();
  assert.deepEqual(await run(k.together(after(60, "a"), after(60, 2))), ["a", 2]);
  assert.ok(performance.now() - started < 110, "a and b must run at the same time");
});
test("startThenStop", async () => {
  const log: string[] = [];
  const forever = Effect.sync(() => log.push("started")).pipe(
    Effect.andThen(Effect.never),
    Effect.onInterrupt(() => Effect.sync(() => log.push("interrupted"))),
  );
  await run(k.startThenStop(forever));
  assert.deepEqual(log, ["started", "interrupted"]);
});
test("fastest", async () => {
  const log: string[] = [];
  const slow = after(500, "slow").pipe(
    Effect.onInterrupt(() => Effect.sync(() => log.push("interrupted"))),
  );
  assert.equal(await run(k.fastest(slow, after(5, "fast"))), "fast");
  assert.deepEqual(log, ["interrupted"]);
});
test("handoff", async () => {
  assert.equal(await run(k.handoff(21)), 42);
});
test("afterGate", async () => {
  const log: string[] = [];
  const effect = Effect.gen(function* () {
    const gate = yield* Deferred.make<void>();
    const fiber = yield* Effect.forkChild(
      k.afterGate(
        gate,
        Effect.sync(() => (log.push("ran"), "value")),
      ),
    );
    yield* Effect.sleep(10);
    log.push("open");
    yield* Deferred.succeed(gate, undefined);
    return yield* Fiber.join(fiber);
  });
  await run(effect);
  assert.deepEqual(log, ["open", "ran"]);
});
