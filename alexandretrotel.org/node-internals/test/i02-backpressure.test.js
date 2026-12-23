import { test } from "node:test";
import assert from "node:assert/strict";
import { Writable } from "node:stream";
import * as k from "#kata/i02-backpressure.js";

const slow = (highWaterMark, seen = []) =>
  new Writable({
    highWaterMark,
    write(chunk, _, callback) {
      seen.push(chunk.toString());
      setImmediate(callback);
    },
  });

test("pressure", () => {
  const stream = slow(4);
  stream.write("ab");
  assert.deepEqual(k.pressure(stream), { buffered: 2, limit: 4, full: false });
  stream.write("cd");
  assert.deepEqual(k.pressure(stream), { buffered: 4, limit: 4, full: true });
});
test("writeAll", async () => {
  const seen = [];
  const stream = slow(4, seen);
  let max = 0;
  const write = stream.write;
  stream.write = function (...args) {
    const result = write.apply(this, args);
    max = Math.max(max, this.writableLength);
    return result;
  };
  await k.writeAll(stream, ["ab", "cd", "ef", "gh", "ij"]);
  assert.equal(seen.join(""), "abcdefghij");
  assert.ok(stream.writableFinished);
  assert.ok(max <= 4, `the buffer went up to ${max} bytes: you do not wait for "drain"`);
});
