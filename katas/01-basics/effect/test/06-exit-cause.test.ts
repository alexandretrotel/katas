import assert from "node:assert/strict";
import { test } from "node:test";

import { Cause, Effect, Exit, Option } from "effect";

import * as k from "#kata/06-exit-cause.ts";

const run = Effect.runPromise;
const defectOf = async <A, E>(effect: Effect.Effect<A, E>) => {
  const exit = await Effect.runPromiseExit(effect);
  assert.ok(Exit.isFailure(exit));
  assert.equal(Cause.hasFails(exit.cause), false);
  return Cause.squash(exit.cause);
};

test("bug", async () => {
  const defect = await defectOf(k.bug("boom"));
  assert.ok(defect instanceof Error);
  assert.equal(defect.message, "boom");
});
test("mustWork", async () => {
  assert.equal(await run(k.mustWork(Effect.succeed(1))), 1);
  assert.equal(await defectOf(k.mustWork(Effect.fail("no"))), "no");
});
test("outcome", async () => {
  assert.equal(await run(k.outcome(Effect.succeed(1))), "success");
  assert.equal(await run(k.outcome(Effect.fail("no"))), "failure");
  assert.equal(await run(k.outcome(Effect.die("bug"))), "defect");
});
test("rescue", async () => {
  assert.equal(await run(k.rescue(Effect.succeed("fine"))), "fine");
  assert.equal(await run(k.rescue(Effect.die("bug"))), "recovered");
  assert.equal(await run(Effect.flip(k.rescue(Effect.fail("no")))), "no");
});
test("runToExit", async () => {
  assert.deepEqual(await k.runToExit(Effect.succeed(1)), Exit.succeed(1));
  assert.ok(Exit.isFailure(await k.runToExit(Effect.fail("no"))));
  assert.ok(Exit.isFailure(await k.runToExit(Effect.die("bug"))));
});
test("errorOf", () => {
  assert.deepEqual(k.errorOf(Exit.fail("no")), Option.some("no"));
  assert.ok(Option.isNone(k.errorOf(Exit.succeed(1))));
  assert.ok(Option.isNone(k.errorOf(Exit.die("bug"))));
});
