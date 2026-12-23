import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/04-buffer.ts";

test("bytes", () => assert.equal(k.bytes("é"), 2));
test("toHex", () => assert.equal(k.toHex("hi"), "6869"));
test("fromBase64", () => assert.equal(k.fromBase64("aGVsbG8="), "hello"));
test("joinChunks (é is cut in two)", () =>
  assert.equal(k.joinChunks([Buffer.from([0x68, 0xc3]), Buffer.from([0xa9])]), "hé"));
test("encodeFrame", () =>
  assert.deepEqual(k.encodeFrame("hi"), Buffer.from([0, 0, 0, 2, 0x68, 0x69])));
test("decodeFrame", () =>
  assert.equal(k.decodeFrame(Buffer.from([0, 0, 0, 2, 0x68, 0x69, 0xff])), "hi"));
