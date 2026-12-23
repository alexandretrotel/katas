import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/16-async-context.ts";

test("withRequestId and currentRequestId", async () => {
  const handle = (id: string, ms: number) =>
    k.withRequestId(id, async () => {
      await sleep(ms);
      return k.currentRequestId();
    });
  assert.deepEqual(await Promise.all([handle("a", 10), handle("b", 1)]), ["a", "b"]);
  assert.equal(k.currentRequestId(), undefined);
});
test("logLine", () => {
  assert.equal(
    k.withRequestId("req-1", () => k.logLine("hello")),
    "[req-1] hello",
  );
  assert.equal(k.logLine("hello"), "[-] hello");
});
