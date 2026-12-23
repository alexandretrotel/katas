// API: process.env · process.cwd · process.memoryUsage · os.homedir · os.tmpdir · os.availableParallelism · util.parseArgs · performance.now
import os from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

// An environment variable, or `fallback` if it is not set.
export function env(name, fallback) {
  throw new Error("TODO");
}

// "~/notes.txt" → "/Users/me/notes.txt"; other paths do not change.
export function expandHome(file) {
  throw new Error("TODO");
}

// { cwd, tmp, cores } of this machine.
export function machine() {
  throw new Error("TODO");
}

// V8 heap in use, in MB (a number, 1 MB = 1024 * 1024).
export function heapMb() {
  throw new Error("TODO");
}

// ["--port", "8080", "-v", "src"] → { port: 8080, verbose: true, files: ["src"] }
// Defaults: port 3000, verbose false. `-v` is short for `--verbose`.
export function parseCli(args) {
  throw new Error("TODO");
}

// How long fn takes to run (it is synchronous), in milliseconds.
export function duration(fn) {
  throw new Error("TODO");
}
