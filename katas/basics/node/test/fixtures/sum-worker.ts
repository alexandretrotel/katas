import { parentPort, workerData } from "node:worker_threads";

if (!Array.isArray(workerData)) throw new Error("expected an array");
parentPort?.postMessage(workerData.reduce((a, b) => a + b, 0));
