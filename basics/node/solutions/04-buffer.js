// API: Buffer.from · Buffer.alloc · Buffer.concat · Buffer.byteLength · toString · subarray · writeUInt32BE · readUInt32BE

// "é" → 2 (UTF-8 bytes, not characters)
export function bytes(text) {
  return Buffer.byteLength(text);
}

// "hi" → "6869"
export function toHex(text) {
  return Buffer.from(text).toString("hex");
}

// "aGVsbG8=" → "hello"
export function fromBase64(encoded) {
  return Buffer.from(encoded, "base64").toString();
}

// [<61>, <62>] → "ab" (join first, decode after)
export function joinChunks(chunks) {
  return Buffer.concat(chunks).toString();
}

// Frame = length of the text on 4 bytes (big-endian), then the text.
// "hi" → <00 00 00 02 68 69>
export function encodeFrame(text) {
  const body = Buffer.from(text);
  const header = Buffer.alloc(4);
  header.writeUInt32BE(body.length);
  return Buffer.concat([header, body]);
}

// The opposite of encodeFrame. Ignores any bytes after the frame.
export function decodeFrame(buffer) {
  const length = buffer.readUInt32BE(0);
  return buffer.subarray(4, 4 + length).toString();
}
