// API: TextEncoder · TextDecoder ({ stream: true }) · Uint8Array (toBase64, fromBase64, toHex) · encodeURIComponent
// The network and the files use bytes. A text becomes bytes with UTF-8.

// The number of bytes of the text in UTF-8: "é" → 2
export function byteLength(text: string): number {
  return new TextEncoder().encode(text).length;
}

// Text → base64, for any text. Trap: btoa("👋") throws an error.
export function toBase64(text: string): string {
  return new TextEncoder().encode(text).toBase64();
}

// The opposite.
export function fromBase64(base64: string): string {
  return new TextDecoder().decode(Uint8Array.fromBase64(base64));
}

// Joins the pieces into a text. Trap: an "é" can be cut between two pieces.
export function decodeChunks(chunks: Uint8Array<ArrayBuffer>[]): string {
  const decoder = new TextDecoder();
  const texts = chunks.map((chunk) => decoder.decode(chunk, { stream: true }));
  return texts.join("") + decoder.decode();
}

// ("https://x.dev/search", "a&b c") → "https://x.dev/search/a%26b%20c"
export function addToPath(url: string, part: string): string {
  return `${url}/${encodeURIComponent(part)}`;
}
