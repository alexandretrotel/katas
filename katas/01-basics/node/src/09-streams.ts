// API: Readable.from · Transform · pipeline (node:stream/promises) · createReadStream · createWriteStream · for await
import { createReadStream, createWriteStream } from "node:fs";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// A Readable that gives each item of the array.
export function fromArray(items: unknown[]): Readable {
  throw new Error("TODO");
}

// Reads a whole stream and returns the number of bytes (the chunks are Buffers).
export async function countBytes(readable: Readable): Promise<number> {
  throw new Error("TODO");
}

// A Transform that changes the text to upper case.
export function upperCase(): Transform {
  throw new Error("TODO");
}

// Copies `from` to `to` in upper case, without loading everything in memory.
export async function copyUpperCase(from: string, to: string): Promise<void> {
  throw new Error("TODO");
}
