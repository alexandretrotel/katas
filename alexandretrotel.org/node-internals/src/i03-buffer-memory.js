// Article: Buffers
// API: StringDecoder (write, end) · buf.buffer · subarray · Buffer.from(buf) · Buffer.alloc
import { StringDecoder } from "node:string_decoder";

// Decodes UTF-8 chunks one by one, even if a character is cut in two.
// Returns an array: the text that comes out of each chunk. [<68 c3>, <a9>] → ["h", "é"]
export function decodeChunks(chunks) {
  throw new Error("TODO");
}

// Are the two Buffers cut from the same ArrayBuffer?
export function sameMemory(a, b) {
  throw new Error("TODO");
}

// The first `n` bytes WITHOUT a copy (if you change one, the other changes too).
export function view(buffer, n) {
  throw new Error("TODO");
}

// The first `n` bytes WITH a copy. Useful to keep a small part of a
// big Buffer without keeping all its memory.
export function copy(buffer, n) {
  throw new Error("TODO");
}
