import assert from "node:assert/strict";
import { test } from "node:test";

import { Duration, Effect, Option } from "effect";

import * as k from "#kata/13-time.ts";

const run = Effect.runPromise;
const after = <A>(millis: number, value: A) => Effect.sleep(millis).pipe(Effect.as(value));
const time = async <A>(effect: Effect.Effect<A>) => {
  const started = performance.now();
  const value = await run(effect);
  return [value, performance.now() - started] as const;
};

test("toMillis", () => {
  assert.equal(k.toMillis("2 seconds"), 2000);
  assert.equal(k.toMillis("1 minute"), 60_000);
  assert.equal(k.toMillis(250), 250);
});
test("addDurations", () => {
  const total = k.addDurations(Duration.seconds(1), Duration.millis(500));
  assert.equal(Duration.toMillis(total), 1500);
});
test("later", async () => {
  const [value, millis] = await time(k.later("a", 40));
  assert.equal(value, "a");
  assert.ok(millis >= 35, `it took only ${millis} ms`);
});
test("delayed", async () => {
  const log: string[] = [];
  const effect = k.delayed(
    Effect.sync(() => log.push("ran")),
    40,
  );
  setTimeout(() => log.push("20 ms"), 20);
  await run(effect);
  assert.deepEqual(log, ["20 ms", "ran"]);
});
test("withLimit", async () => {
  assert.equal(await run(k.withLimit(after(5, "fast"), 200)), "fast");
  assert.equal(await run(Effect.flip(k.withLimit(after(500, "slow"), 20))), "too slow");
});
test("maybe", async () => {
  assert.deepEqual(await run(k.maybe(after(5, "fast"), 200)), Option.some("fast"));
  assert.ok(Option.isNone(await run(k.maybe(after(500, "slow"), 20))));
});
test("measure", async () => {
  const millis = await run(k.measure(after(40, "a")));
  assert.ok(millis >= 35 && millis < 200, `measured ${millis} ms`);
});
