import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect } from "effect";

import * as k from "#kata/10-resources.ts";

const run = Effect.runPromise;
const error = <A, E>(effect: Effect.Effect<A, E>) => run(Effect.flip(effect));

test("withCleanup", async () => {
  const log: string[] = [];
  assert.equal(await run(k.withCleanup(Effect.succeed(1), log)), 1);
  assert.equal(await error(k.withCleanup(Effect.fail("no"), log)), "no");
  assert.deepEqual(log, ["cleanup", "cleanup"]);
});
test("open", async () => {
  const log: string[] = [];
  const effect = Effect.gen(function* () {
    const file = yield* k.open("a.txt", log);
    log.push(`use ${file.name}`);
  });
  assert.deepEqual(log, []);
  await run(Effect.scoped(effect));
  assert.deepEqual(log, ["open a.txt", "use a.txt", "close a.txt"]);
});
test("read", async () => {
  const log: string[] = [];
  assert.equal(await run(k.read("a.txt", log)), "a.txt");
  assert.deepEqual(log, ["open a.txt", "read a.txt", "close a.txt"]);
});
test("copy", async () => {
  const log: string[] = [];
  await run(k.copy("a.txt", "b.txt", log));
  assert.deepEqual(log, ["open a.txt", "open b.txt", "copy", "close b.txt", "close a.txt"]);
});
test("span", async () => {
  const log: string[] = [];
  const effect = Effect.gen(function* () {
    yield* k.span(log);
    log.push("work");
  });
  await run(Effect.scoped(effect));
  assert.deepEqual(log, ["start", "work", "end"]);
});
test("bracket", async () => {
  const log: string[] = [];
  const use = (resource: string) => Effect.sync(() => (log.push(`use ${resource}`), 1));
  assert.equal(await run(k.bracket(use, log)), 1);
  assert.deepEqual(log, ["acquire", "use resource", "release"]);
  assert.equal(await error(k.bracket(() => Effect.fail("no"), log)), "no");
  assert.deepEqual(log.slice(3), ["acquire", "release"]);
});
test("logExit", async () => {
  const log: string[] = [];
  assert.equal(await run(k.logExit(Effect.succeed(1), log)), 1);
  assert.equal(await error(k.logExit(Effect.fail("no"), log)), "no");
  assert.deepEqual(log, ["success", "failure"]);
});
