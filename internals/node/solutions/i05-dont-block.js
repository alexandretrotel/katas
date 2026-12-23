// Articles: The thread pool, The event loop (Blocking the loop)
// API: crypto.pbkdf2 (async version) · Promise.all · setImmediate from node:timers/promises
import { pbkdf2 } from "node:crypto";
import { setImmediate as nextLoop } from "node:timers/promises";
import { promisify } from "node:util";

// Number of threads in the pool: the variable UV_THREADPOOL_SIZE, or 4 by default.
export function poolSize(env = process.env) {
  return Number(env.UV_THREADPOOL_SIZE ?? 4);
}

// Hashes all the passwords in parallel in the thread pool, without blocking.
// pbkdf2 with: salt "salt", 100_000 iterations, 32 bytes, "sha512". → hexadecimal
export async function hashAll(passwords) {
  const hash = promisify(pbkdf2);
  const keys = await Promise.all(passwords.map((p) => hash(p, "salt", 100_000, 32, "sha512")));
  return keys.map((key) => key.toString("hex"));
}

// Adds up a huge array, but gives control back to the event loop
// every `size` items, so the server can still answer.
export async function sumWithoutBlocking(numbers, size) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (i > 0 && i % size === 0) await nextLoop();
    sum += numbers[i];
  }
  return sum;
}
