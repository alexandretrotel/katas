import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";

import * as k from "#kata/15-worker-threads.ts";

const file = path.join(import.meta.dirname, "fixtures/sum-worker.ts");
test("runWorker", async () => {
  assert.equal(await k.runWorker(file, [1, 2, 3]), 6);
  await assert.rejects(k.runWorker(file, "oops"), /expected an array/);
});
test("move", () => {
  const original = new Uint8Array([1, 2, 3]).buffer;
  const moved = k.move(original);
  assert.deepEqual([...new Uint8Array(moved)], [1, 2, 3]);
  assert.equal(original.byteLength, 0);
});
test("sharedCounters", () => {
  const counters = k.sharedCounters(4);
  assert.equal(counters.length, 4);
  assert.ok(counters instanceof Int32Array);
  assert.ok(counters.buffer instanceof SharedArrayBuffer);
});
test("increment", () => {
  const counters = new Int32Array(new SharedArrayBuffer(8));
  assert.equal(k.increment(counters, 1), 1);
  assert.equal(k.increment(counters, 1), 2);
  assert.deepEqual([...counters], [0, 2]);
});
