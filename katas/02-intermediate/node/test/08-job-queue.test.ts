import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/08-job-queue.ts";

test("done, failed, then idle", async () => {
  const queue = new k.JobQueue(async (n: number) => {
    if (n === 2) throw new Error("bad job");
    return n * 10;
  });
  const log: unknown[] = [];
  queue.on("done", (job, result) => log.push([job, result]));
  queue.on("failed", (job, error) => log.push([job, (error as Error).message]));
  const idle = new Promise<void>((resolve) => queue.once("idle", resolve));
  for (const job of [1, 2, 3]) queue.push(job);
  await idle;
  assert.deepEqual(log, [
    [1, 10],
    [2, "bad job"],
    [3, 30],
  ]);
});
test("concurrency", async () => {
  let running = 0;
  let most = 0;
  const queue = new k.JobQueue(async () => {
    most = Math.max(most, ++running);
    await sleep(5);
    running--;
  }, 2);
  for (let i = 0; i < 5; i++) queue.push(i);
  await new Promise<void>((resolve) => queue.once("idle", resolve));
  assert.equal(most, 2);
});
test("drain", async () => {
  let finished = 0;
  const queue = new k.JobQueue(async () => {
    await sleep(5);
    finished++;
  });
  await queue.drain();
  queue.push("a");
  queue.push("b");
  await queue.drain();
  assert.equal(finished, 2);
});
