// API: Readable.from · Transform · pipeline (node:stream/promises) · createReadStream · createWriteStream · for await
import { createReadStream, createWriteStream } from "node:fs";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// A Readable that gives each item of the array.
export function fromArray(items: unknown[]): Readable {
  return Readable.from(items);
}

// Reads a whole stream and returns the number of bytes (the chunks are Buffers).
export async function countBytes(readable: Readable): Promise<number> {
  let total = 0;
  for await (const chunk of readable) total += chunk.length;
  return total;
}

// A Transform that changes the text to upper case.
export function upperCase(): Transform {
  return new Transform({
    transform(chunk, encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

// Copies `from` to `to` in upper case, without loading everything in memory.
export async function copyUpperCase(from: string, to: string): Promise<void> {
  await pipeline(createReadStream(from), upperCase(), createWriteStream(to));
}
