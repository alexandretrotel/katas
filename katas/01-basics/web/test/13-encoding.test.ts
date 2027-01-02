import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/13-encoding.ts";

test("byteLength", () => assert.deepEqual(["a", "é", "👋"].map(k.byteLength), [1, 2, 4]));
test("toBase64", () => {
  assert.equal(k.toBase64("hi"), "aGk=");
  assert.equal(k.toBase64("é👋"), "w6nwn5GL");
});
test("fromBase64", () => assert.equal(k.fromBase64("w6nwn5GL"), "é👋"));
test("decodeChunks", () => {
  const bytes = new TextEncoder().encode("café 👋");
  const chunks = [...bytes].map((byte) => Uint8Array.of(byte));
  assert.equal(k.decodeChunks(chunks), "café 👋");
  assert.equal(k.decodeChunks([bytes.slice(0, 4)]), "caf\uFFFD", "a character is not complete");
});
test("addToPath", () => {
  assert.equal(k.addToPath("https://x.dev/search", "a&b c"), "https://x.dev/search/a%26b%20c");
  assert.equal(k.addToPath("https://x.dev/files", "a/b"), "https://x.dev/files/a%2Fb");
});
