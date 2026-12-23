// Article: Buffers
// API: StringDecoder (write, end) · buf.buffer · subarray · Buffer.from(buf) · Buffer.alloc
import { StringDecoder } from "node:string_decoder";

// Decodes UTF-8 chunks one by one, even if a character is cut in two.
// Returns an array: the text that comes out of each chunk. [<68 c3>, <a9>] → ["h", "é"]
export function decodeChunks(chunks: Buffer[]): string[] {
  const decoder = new StringDecoder("utf8");
  return chunks.map((chunk) => decoder.write(chunk));
}

// Are the two Buffers cut from the same ArrayBuffer?
export function sameMemory(a: Buffer, b: Buffer): boolean {
  return a.buffer === b.buffer;
}

// The first `n` bytes WITHOUT a copy (if you change one, the other changes too).
export function view(buffer: Buffer, n: number): Buffer {
  return buffer.subarray(0, n);
}

// The first `n` bytes WITH a copy. Useful to keep a small part of a
// big Buffer without keeping all its memory.
export function copy(buffer: Buffer, n: number): Buffer {
  return Buffer.from(buffer.subarray(0, n));
}
