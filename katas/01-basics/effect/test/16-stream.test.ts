import assert from "node:assert/strict";
import { test } from "node:test";

import { Effect, Stream } from "effect";

import * as k from "#kata/16-stream.ts";

const run = Effect.runPromise;

test("collect", async () => {
  assert.deepEqual(await run(k.collect([1, 2, 3])), [1, 2, 3]);
  assert.deepEqual(await run(k.collect(new Set(["a", "b"]))), ["a", "b"]);
});
test("evenSquares", async () => {
  const stream = k.evenSquares(Stream.make(1, 2, 3, 4));
  assert.deepEqual(await run(Stream.runCollect(stream)), [4, 16]);
});
test("powersOfTwo", async () => {
  assert.deepEqual(await run(k.powersOfTwo(5)), [1, 2, 4, 8, 16]);
  assert.deepEqual(await run(k.powersOfTwo(0)), []);
});
test("sum", async () => {
  assert.equal(await run(k.sum(Stream.make(1, 2, 3, 4))), 10);
  assert.equal(await run(k.sum(Stream.empty)), 0);
  assert.equal(await run(Effect.flip(k.sum(Stream.fail("no")))), "no");
});
test("loadEach", async () => {
  const load = (id: number) => (id < 3 ? Effect.succeed(`user ${id}`) : Effect.fail(`no ${id}`));
  const users = k.loadEach(Stream.make(1, 2), load);
  assert.deepEqual(await run(Stream.runCollect(users)), ["user 1", "user 2"]);
  const failing = k.loadEach(Stream.make(1, 3, 2), load);
  assert.equal(await run(Effect.flip(Stream.runCollect(failing))), "no 3");
});
test("lines", async () => {
  const chunks = Stream.make("one\ntw", "o\nth", "ree");
  assert.deepEqual(await run(k.lines(chunks)), ["one", "two", "three"]);
});
