// Articles: The thread pool, The event loop (Blocking the loop)
// API: crypto.pbkdf2 (async version) · Promise.all · setImmediate from node:timers/promises
import { pbkdf2 } from "node:crypto";
import { setImmediate as nextLoop } from "node:timers/promises";
import { promisify } from "node:util";

// Number of threads in the pool: the variable UV_THREADPOOL_SIZE, or 4 by default.
export function poolSize(env = process.env) {
  throw new Error("TODO");
}

// Hashes all the passwords in parallel in the thread pool, without blocking.
// pbkdf2 with: salt "salt", 100_000 iterations, 32 bytes, "sha512". → hexadecimal
export async function hashAll(passwords) {
  throw new Error("TODO");
}

// Adds up a huge array, but gives control back to the event loop
// every `size` items, so the server can still answer.
export async function sumWithoutBlocking(numbers, size) {
  throw new Error("TODO");
}
