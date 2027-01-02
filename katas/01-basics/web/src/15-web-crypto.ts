// API: crypto.getRandomValues · crypto.subtle (digest, importKey, sign, verify, encrypt, decrypt) · TextEncoder · bytes.toHex
// All of crypto.subtle works with bytes, and returns a promise of an ArrayBuffer.

// `size` random bytes, in hexadecimal. (Math.random is not safe for a secret.)
export function randomHex(size: number): string {
  throw new Error("TODO");
}

// SHA-256 in hexadecimal.
export async function sha256(text: string): Promise<string> {
  throw new Error("TODO");
}

// Turns a secret text into a key for HMAC with SHA-256.
// Nobody can export it, and it can only "sign" and "verify".
export function hmacKey(secret: string): Promise<CryptoKey> {
  throw new Error("TODO");
}

// Is it the signature of this text with this key? (Compares in constant time for you.)
export function isSigned(
  key: CryptoKey,
  text: string,
  signature: Uint8Array<ArrayBuffer>,
): Promise<boolean> {
  throw new Error("TODO");
}

type Secret = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer };

// Encrypts with AES-GCM. `iv` is 12 random bytes, new for each message. It is not a secret.
export async function encrypt(key: CryptoKey, text: string): Promise<Secret> {
  throw new Error("TODO");
}

// The opposite. Throws an error if somebody changed the data.
export async function decrypt(key: CryptoKey, { iv, data }: Secret): Promise<string> {
  throw new Error("TODO");
}
