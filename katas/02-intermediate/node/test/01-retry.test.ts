import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/01-retry.ts";

// Fails `failures` times, then works.
const flaky = (failures: number) => {
  const task = async () => {
    task.calls++;
    if (task.calls <= failures) throw new Error(`failure ${task.calls}`);
    return "ok";
  };
  task.calls = 0;
  return task;
};

test("backoff", () =>
  assert.deepEqual(
    [1, 2, 3].map((n) => k.backoff(n, 100)),
    [100, 200, 400],
  ));
test("retry: works after two failures", async () => {
  const task = flaky(2);
  const start = performance.now();
  assert.equal(await k.retry(task, { max: 5, delay: 10 }), "ok");
  assert.equal(task.calls, 3);
  assert.ok(performance.now() - start >= 25, "it must wait 10 ms, then 20 ms");
});
test("retry: throws the last error", async () => {
  const task = flaky(9);
  await assert.rejects(k.retry(task, { max: 3, delay: 1 }), /failure 3/);
  assert.equal(task.calls, 3);
});
test("retry: stops when the signal aborts", async () => {
  const task = flaky(9);
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 10);
  const start = performance.now();
  await assert.rejects(k.retry(task, { max: 9, delay: 2000, signal: controller.signal }), {
    name: "AbortError",
  });
  assert.equal(task.calls, 1);
  assert.ok(performance.now() - start < 1000, "it must stop during the wait");
});
