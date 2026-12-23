import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/i03-buffer-memory.ts";

test("decodeChunks", () =>
  assert.deepEqual(k.decodeChunks([Buffer.from([0x68, 0xc3]), Buffer.from([0xa9])]), ["h", "é"]));
test("sameMemory", () => {
  assert.equal(k.sameMemory(Buffer.allocUnsafe(10), Buffer.allocUnsafe(10)), true); // the 8 KB pool
  assert.equal(k.sameMemory(Buffer.alloc(10), Buffer.alloc(10)), false);
});
test("view", () => {
  const buffer = Buffer.from("abc");
  const part = k.view(buffer, 2);
  buffer[0] = 0x7a;
  assert.equal(part.toString(), "zb");
});
test("copy", () => {
  const buffer = Buffer.from("abc");
  const part = k.copy(buffer, 2);
  buffer[0] = 0x7a;
  assert.equal(part.toString(), "ab");
});
