// API: TextEncoder · TextDecoder ({ stream: true }) · Uint8Array (toBase64, fromBase64, toHex) · encodeURIComponent
// The network and the files use bytes. A text becomes bytes with UTF-8.

// The number of bytes of the text in UTF-8: "é" → 2
export function byteLength(text: string): number {
  throw new Error("TODO");
}

// Text → base64, for any text. Trap: btoa("👋") throws an error.
export function toBase64(text: string): string {
  throw new Error("TODO");
}

// The opposite.
export function fromBase64(base64: string): string {
  throw new Error("TODO");
}

// Joins the pieces into a text. Trap: an "é" can be cut between two pieces.
export function decodeChunks(chunks: Uint8Array<ArrayBuffer>[]): string {
  throw new Error("TODO");
}

// ("https://x.dev/search", "a&b c") → "https://x.dev/search/a%26b%20c"
export function addToPath(url: string, part: string): string {
  throw new Error("TODO");
}
