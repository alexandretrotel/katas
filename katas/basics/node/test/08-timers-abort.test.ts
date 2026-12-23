import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/08-timers-abort.ts";

test("later", async () => assert.equal(await k.later(5, "ok"), "ok"));
test("cancelableWait", async () => {
  assert.equal(await k.cancelableWait(5, new AbortController().signal), "done");
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 5);
  assert.equal(await k.cancelableWait(5000, controller.signal), "canceled");
});
test("withDeadline", async () => {
  const slow = (signal: AbortSignal) => sleep(2000, "too late", { signal });
  await assert.rejects(k.withDeadline(slow, 10));
  assert.equal(await k.withDeadline(async () => "fast", 1000), "fast");
});
test("cancelable", async () => {
  const { result, cancel } = k.cancelable((signal) => sleep(2000, "x", { signal }));
  cancel();
  await assert.rejects(result, { name: "AbortError" });
});
test("repeat", async () => {
  let n = 0;
  await k.repeat(() => n++, 2, 3);
  assert.equal(n, 3);
});
test("gate", async () => {
  const { promise, open } = k.gate();
  let passed = false;
  const waiting = promise.then(() => (passed = true));
  await sleep(5);
  assert.equal(passed, false);
  open();
  await waiting;
  assert.equal(passed, true);
});
