import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect, Ref } from "effect";

import * as k from "#kata/11-ref.ts";

const run = Effect.runPromise;

test("makeCounter", async () => {
  const effect = Effect.gen(function* () {
    const a = yield* k.makeCounter();
    const b = yield* k.makeCounter();
    yield* Ref.set(a, 0);
    return [yield* Ref.get(a), yield* Ref.get(b)];
  });
  assert.deepEqual(await run(effect), [0, 10]);
});
test("increment", async () => {
  const effect = Effect.gen(function* () {
    const counter = yield* Ref.make(0);
    yield* k.increment(counter);
    yield* k.increment(counter);
    return yield* Ref.get(counter);
  });
  assert.equal(await run(effect), 2);
});
test("incrementAndGet", async () => {
  const effect = Effect.gen(function* () {
    const counter = yield* Ref.make(5);
    return [yield* k.incrementAndGet(counter), yield* Ref.get(counter)];
  });
  assert.deepEqual(await run(effect), [6, 6]);
});
test("nextId", async () => {
  const effect = Effect.gen(function* () {
    const ids = yield* Ref.make(1);
    return [yield* k.nextId(ids), yield* k.nextId(ids), yield* Ref.get(ids)];
  });
  assert.deepEqual(await run(effect), [1, 2, 3]);
});
test("swap", async () => {
  const effect = Effect.gen(function* () {
    const ref = yield* Ref.make("old");
    return [yield* k.swap(ref, "new"), yield* Ref.get(ref)];
  });
  assert.deepEqual(await run(effect), ["old", "new"]);
});
test("shift", async () => {
  const effect = Effect.gen(function* () {
    const list = yield* Ref.make<readonly string[]>(["a", "b"]);
    const taken = [yield* k.shift(list), yield* k.shift(list), yield* k.shift(list)];
    return [taken, yield* Ref.get(list)];
  });
  assert.deepEqual(await run(effect), [["a", "b", undefined], []]);
});
test("sum", async () => {
  assert.equal(await run(k.sum([1, 2, 3, 4])), 10);
  assert.equal(await run(k.sum([])), 0);
});
