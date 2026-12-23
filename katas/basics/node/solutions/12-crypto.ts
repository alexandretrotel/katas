// API: createHash · createHmac · randomBytes · randomUUID · timingSafeEqual · scrypt
import crypto from "node:crypto";
import { promisify } from "node:util";

// SHA-256 in hexadecimal.
export function sha256(text: string): string {
  return crypto.createHash("sha256").update(text).digest("hex");
}

// A unique ID (UUID v4).
export function newId(): string {
  return crypto.randomUUID();
}

// A random token of `size` bytes, in base64url.
export function newToken(size: number): string {
  return crypto.randomBytes(size).toString("base64url");
}

// HMAC-SHA256 signature in hexadecimal (like GitHub or Stripe webhooks).
export function sign(body: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(body).digest("hex");
}

// Checks a signature in constant time. Be careful: timingSafeEqual throws
// an error if the two Buffers do not have the same length.
export function verify(body: string, secret: string, signature: string): boolean {
  const expected = Buffer.from(sign(body, secret));
  const received = Buffer.from(signature);
  return expected.length === received.length && crypto.timingSafeEqual(expected, received);
}

// Makes a 64-byte key with scrypt, without blocking. Returns hexadecimal.
export async function derive(password: string, salt: string): Promise<string> {
  const scrypt = promisify<string, string, number, Buffer>(crypto.scrypt);
  return (await scrypt(password, salt, 64)).toString("hex");
}
