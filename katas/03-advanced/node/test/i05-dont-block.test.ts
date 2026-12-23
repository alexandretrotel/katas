import assert from "node:assert/strict";
import { pbkdf2Sync } from "node:crypto";
import { test } from "node:test";

import * as k from "#kata/i05-dont-block.ts";

test("poolSize", () => {
  assert.equal(k.poolSize({}), 4);
  assert.equal(k.poolSize({ UV_THREADPOOL_SIZE: "8" }), 8);
});
test("hashAll", async (t) => {
  let loops = 0;
  const timer = setInterval(() => loops++, 1);
  t.after(() => clearInterval(timer));
  const result = await k.hashAll(["a", "b"]);
  clearInterval(timer);
  assert.deepEqual(
    result,
    ["a", "b"].map((p) => pbkdf2Sync(p, "salt", 100_000, 32, "sha512").toString("hex")),
  );
  assert.ok(loops > 0, "the event loop was blocked");
});
test("sumWithoutBlocking", async (t) => {
  let loops = 0;
  let done = false;
  t.after(() => (done = true));
  const count = () => {
    loops++;
    if (!done) setImmediate(count);
  };
  setImmediate(count);
  const sum = await k.sumWithoutBlocking(Array(100).fill(1), 10);
  done = true;
  assert.equal(sum, 100);
  assert.ok(loops >= 8, `the event loop only ran ${loops} times`);
});
