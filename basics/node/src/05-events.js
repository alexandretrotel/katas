// API: EventEmitter (on, once, off, emit, listenerCount) · once from node:events (promise version)
import { EventEmitter, once } from "node:events";

// Waits for the next "ready" event and returns its first value.
export async function waitReady(emitter) {
  throw new Error("TODO");
}

// Listens to `name`, and returns a function that stops listening.
export function subscribe(emitter, name, listener) {
  throw new Error("TODO");
}

// Emits "error" only if someone listens to it (if not, Node would throw the error).
// Returns true if the error was emitted.
export function safeError(emitter, error) {
  throw new Error("TODO");
}

export class Store extends EventEmitter {
  #data = new Map();

  // Saves the value, then emits "change" with (key, value).
  // Emits nothing if the value is already the same.
  set(key, value) {
    throw new Error("TODO");
  }
}
