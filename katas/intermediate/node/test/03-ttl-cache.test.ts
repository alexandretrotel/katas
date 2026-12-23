import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/03-ttl-cache.ts";

test("set and get", () => {
  let time = 0;
  const cache = new k.TtlCache(100, () => time);
  cache.set("a", 1);
  time = 99;
  assert.equal(cache.get("a"), 1);
  time = 100;
  assert.equal(cache.get("a"), undefined);
  assert.equal(cache.get("b"), undefined);
});
test("delete", () => {
  const cache = new k.TtlCache(100);
  cache.set("a", 1);
  cache.delete("a");
  assert.equal(cache.get("a"), undefined);
});
test("getOrLoad: one request for two calls", async () => {
  const cache = new Map();
  let calls = 0;
  const load = async () => ++calls;
  const results = await Promise.all([k.getOrLoad(cache, "a", load), k.getOrLoad(cache, "a", load)]);
  assert.deepEqual(results, [1, 1]);
});
test("getOrLoad: does not keep an error", async () => {
  const cache = new Map();
  await assert.rejects(
    k.getOrLoad(cache, "a", async () => {
      throw new Error("down");
    }),
    /down/,
  );
  assert.equal(await k.getOrLoad(cache, "a", async () => "ok"), "ok");
});
