// API: EventEmitter (on, once, off, emit, listenerCount) · once from node:events (promise version)
import { EventEmitter, once } from "node:events";

// Waits for the next "ready" event and returns its first value.
export async function waitReady(emitter) {
  const [value] = await once(emitter, "ready");
  return value;
}

// Listens to `name`, and returns a function that stops listening.
export function subscribe(emitter, name, listener) {
  emitter.on(name, listener);
  return () => emitter.off(name, listener);
}

// Emits "error" only if someone listens to it (if not, Node would throw the error).
// Returns true if the error was emitted.
export function safeError(emitter, error) {
  if (emitter.listenerCount("error") === 0) return false;
  return emitter.emit("error", error);
}

export class Store extends EventEmitter {
  #data = new Map();

  // Saves the value, then emits "change" with (key, value).
  // Emits nothing if the value is already the same.
  set(key, value) {
    if (this.#data.get(key) === value) return;
    this.#data.set(key, value);
    this.emit("change", key, value);
  }
}
