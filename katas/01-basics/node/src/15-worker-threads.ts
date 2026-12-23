// API: new Worker(file, { workerData }) · "message" · "error" · structuredClone({ transfer }) · SharedArrayBuffer · Atomics
import { Worker } from "node:worker_threads";

// Starts the worker with `data`. Resolves with its first message,
// and rejects if the worker throws an error.
export function runWorker(file: string, data: unknown): Promise<unknown> {
  throw new Error("TODO");
}

// Moves an ArrayBuffer without a copy: the original becomes empty (byteLength 0).
export function move(arrayBuffer: ArrayBuffer): ArrayBuffer {
  throw new Error("TODO");
}

// An Int32Array with `length` slots that threads can share.
export function sharedCounters(length: number): Int32Array<SharedArrayBuffer> {
  throw new Error("TODO");
}

// Adds 1 to the slot `index` in an atomic way, and returns the NEW value.
export function increment(counters: Int32Array<SharedArrayBuffer>, index: number): number {
  throw new Error("TODO");
}
