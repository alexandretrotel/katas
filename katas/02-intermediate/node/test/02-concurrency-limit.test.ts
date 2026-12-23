import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/02-concurrency-limit.ts";

test("mapLimit", async () => {
  let running = 0;
  let most = 0;
  const double = async (n: number) => {
    most = Math.max(most, ++running);
    await sleep(12 - n * 2); // the last ones are the fastest
    running--;
    return n * 2;
  };
  assert.deepEqual(await k.mapLimit([1, 2, 3, 4, 5], 2, double), [2, 4, 6, 8, 10]);
  assert.equal(most, 2, `${most} ran at the same time, and not 2`);
});
test("chunk", () => {
  assert.deepEqual(k.chunk([1, 2, 3], 2), [[1, 2], [3]]);
  assert.deepEqual(k.chunk([], 2), []);
});
test("settle", async () => {
  const error = new Error("no");
  const result = await k.settle([Promise.resolve(1), Promise.reject(error), Promise.resolve(2)]);
  assert.deepEqual(result, { values: [1, 2], errors: [error] });
});
