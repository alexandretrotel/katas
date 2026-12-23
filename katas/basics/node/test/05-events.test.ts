import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { test } from "node:test";

import * as k from "#kata/05-events.ts";

test("waitReady", async () => {
  const emitter = new EventEmitter();
  setImmediate(() => emitter.emit("ready", 42));
  assert.equal(await k.waitReady(emitter), 42);
});
test("subscribe", () => {
  const emitter = new EventEmitter();
  const seen: number[] = [];
  const stop = k.subscribe(emitter, "msg", (m) => seen.push(m));
  emitter.emit("msg", 1);
  stop();
  emitter.emit("msg", 2);
  assert.deepEqual(seen, [1]);
});
test("safeError", () => {
  const emitter = new EventEmitter();
  assert.equal(k.safeError(emitter, new Error("x")), false);
  let caught: string | undefined;
  emitter.on("error", (e) => (caught = e.message));
  assert.equal(k.safeError(emitter, new Error("boom")), true);
  assert.equal(caught, "boom");
});
test("Store", () => {
  const store = new k.Store();
  const seen: unknown[][] = [];
  store.on("change", (...args) => seen.push(args));
  store.set("theme", "dark");
  store.set("theme", "dark");
  store.set("theme", "light");
  assert.deepEqual(seen, [
    ["theme", "dark"],
    ["theme", "light"],
  ]);
});
