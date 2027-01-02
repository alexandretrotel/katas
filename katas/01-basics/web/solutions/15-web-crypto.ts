// API: crypto.getRandomValues · crypto.subtle (digest, importKey, sign, verify, encrypt, decrypt) · TextEncoder · bytes.toHex
// All of crypto.subtle works with bytes, and returns a promise of an ArrayBuffer.

// `size` random bytes, in hexadecimal. (Math.random is not safe for a secret.)
export function randomHex(size: number): string {
  return crypto.getRandomValues(new Uint8Array(size)).toHex();
}

// SHA-256 in hexadecimal.
export async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return new Uint8Array(hash).toHex();
}

// Turns a secret text into a key for HMAC with SHA-256.
// Nobody can export it, and it can only "sign" and "verify".
export function hmacKey(secret: string): Promise<CryptoKey> {
  const algorithm = { name: "HMAC", hash: "SHA-256" };
  const bytes = new TextEncoder().encode(secret);
  return crypto.subtle.importKey("raw", bytes, algorithm, false, ["sign", "verify"]);
}

// Is it the signature of this text with this key? (Compares in constant time for you.)
export function isSigned(
  key: CryptoKey,
  text: string,
  signature: Uint8Array<ArrayBuffer>,
): Promise<boolean> {
  return crypto.subtle.verify("HMAC", key, signature, new TextEncoder().encode(text));
}

type Secret = { iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer };

// Encrypts with AES-GCM. `iv` is 12 random bytes, new for each message. It is not a secret.
export async function encrypt(key: CryptoKey, text: string): Promise<Secret> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const bytes = new TextEncoder().encode(text);
  return { iv, data: await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes) };
}

// The opposite. Throws an error if somebody changed the data.
export async function decrypt(key: CryptoKey, { iv, data }: Secret): Promise<string> {
  const bytes = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return new TextDecoder().decode(bytes);
}
