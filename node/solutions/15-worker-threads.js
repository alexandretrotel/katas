// API: new Worker(file, { workerData }) · "message" · "error" · structuredClone({ transfer }) · SharedArrayBuffer · Atomics
import { Worker } from "node:worker_threads";

// Starts the worker with `data`. Resolves with its first message,
// and rejects if the worker throws an error.
export function runWorker(file, data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(file, { workerData: data });
    worker.once("message", resolve);
    worker.once("error", reject);
  });
}

// Moves an ArrayBuffer without a copy: the original becomes empty (byteLength 0).
export function move(arrayBuffer) {
  return structuredClone(arrayBuffer, { transfer: [arrayBuffer] });
}

// An Int32Array with `length` slots that threads can share.
export function sharedCounters(length) {
  return new Int32Array(new SharedArrayBuffer(length * Int32Array.BYTES_PER_ELEMENT));
}

// Adds 1 to the slot `index` in an atomic way, and returns the NEW value.
export function increment(counters, index) {
  return Atomics.add(counters, index, 1) + 1;
}
