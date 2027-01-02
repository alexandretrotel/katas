import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/14-web-streams.ts";

const bytes = (...pieces: number[][]) =>
  new ReadableStream<Uint8Array<ArrayBuffer>>({
    start(controller) {
      for (const piece of pieces) controller.enqueue(Uint8Array.from(piece));
      controller.close();
    },
  });

test("fromArray", async () => {
  const stream = k.fromArray(["a", "b"]);
  assert.ok(stream instanceof ReadableStream, "it is not a ReadableStream");
  assert.deepEqual(await Array.fromAsync(stream), ["a", "b"]);
});
test("toArray", async () => {
  assert.deepEqual(await k.toArray(new Blob(["hi"]).stream()), [Uint8Array.of(104, 105)]);
  assert.deepEqual(await k.toArray(bytes()), []);
});
test("filter", async () => {
  const even = k.filter<number>((n) => n % 2 === 0);
  const numbers = new ReadableStream<number>({
    start(controller) {
      for (const n of [1, 2, 3, 4]) controller.enqueue(n);
      controller.close();
    },
  });
  assert.deepEqual(await Array.fromAsync(numbers.pipeThrough(even)), [2, 4]);
});
test("readText", async () => {
  assert.equal(await k.readText(bytes([104, 105, 195], [169])), "hié");
});
test("gzip", async () => {
  const zipped = k.gzip(new Blob(["hello"]));
  const text = new Response(zipped.pipeThrough(new DecompressionStream("gzip"))).text();
  assert.equal(await text, "hello");
});
