// API: EventEmitter (on, once, off, emit, listenerCount) · once from node:events (promise version)
import { EventEmitter, once } from "node:events";

// Waits for the next "ready" event and returns its first value.
export async function waitReady(emitter: EventEmitter): Promise<unknown> {
  throw new Error("TODO");
}

// Listens to `name`, and returns a function that stops listening.
export function subscribe(
  emitter: EventEmitter,
  name: string,
  listener: (...args: any[]) => void,
): () => void {
  throw new Error("TODO");
}

// Emits "error" only if someone listens to it (if not, Node would throw the error).
// Returns true if the error was emitted.
export function safeError(emitter: EventEmitter, error: Error): boolean {
  throw new Error("TODO");
}

export class Store extends EventEmitter<{ change: [key: string, value: unknown] }> {
  #data = new Map<string, unknown>();

  // Saves the value, then emits "change" with (key, value).
  // Emits nothing if the value is already the same.
  set(key: string, value: unknown): void {
    throw new Error("TODO");
  }
}
