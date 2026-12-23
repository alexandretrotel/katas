// API: createHash · createHmac · randomBytes · randomUUID · timingSafeEqual · scrypt
import crypto from "node:crypto";
import { promisify } from "node:util";

// SHA-256 in hexadecimal.
export function sha256(text: string): string {
  throw new Error("TODO");
}

// A unique ID (UUID v4).
export function newId(): string {
  throw new Error("TODO");
}

// A random token of `size` bytes, in base64url.
export function newToken(size: number): string {
  throw new Error("TODO");
}

// HMAC-SHA256 signature in hexadecimal (like GitHub or Stripe webhooks).
export function sign(body: string, secret: string): string {
  throw new Error("TODO");
}

// Checks a signature in constant time. Be careful: timingSafeEqual throws
// an error if the two Buffers do not have the same length.
export function verify(body: string, secret: string, signature: string): boolean {
  throw new Error("TODO");
}

// Makes a 64-byte key with scrypt, without blocking. Returns hexadecimal.
export async function derive(password: string, salt: string): Promise<string> {
  throw new Error("TODO");
}
