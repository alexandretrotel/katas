// API: Buffer.from · Buffer.alloc · Buffer.concat · Buffer.byteLength · toString · subarray · writeUInt32BE · readUInt32BE

// "é" → 2 (UTF-8 bytes, not characters)
export function bytes(text: string): number {
  throw new Error("TODO");
}

// "hi" → "6869"
export function toHex(text: string): string {
  throw new Error("TODO");
}

// "aGVsbG8=" → "hello"
export function fromBase64(encoded: string): string {
  throw new Error("TODO");
}

// [<61>, <62>] → "ab" (join first, decode after)
export function joinChunks(chunks: Buffer[]): string {
  throw new Error("TODO");
}

// Frame = length of the text on 4 bytes (big-endian), then the text.
// "hi" → <00 00 00 02 68 69>
export function encodeFrame(text: string): Buffer {
  throw new Error("TODO");
}

// The opposite of encodeFrame. Ignores any bytes after the frame.
export function decodeFrame(buffer: Buffer): string {
  throw new Error("TODO");
}
