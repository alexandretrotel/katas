// API: process.env · process.cwd · process.memoryUsage · os.homedir · os.tmpdir · os.availableParallelism · util.parseArgs · performance.now
import os from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";

// An environment variable, or `fallback` if it is not set.
export function env(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

// "~/notes.txt" → "/Users/me/notes.txt"; other paths do not change.
export function expandHome(file: string): string {
  return file.startsWith("~/") ? path.join(os.homedir(), file.slice(2)) : file;
}

// { cwd, tmp, cores } of this machine.
export function machine(): { cwd: string; tmp: string; cores: number } {
  return { cwd: process.cwd(), tmp: os.tmpdir(), cores: os.availableParallelism() };
}

// V8 heap in use, in MB (a number, 1 MB = 1024 * 1024).
export function heapMb(): number {
  return process.memoryUsage().heapUsed / 1024 / 1024;
}

// ["--port", "8080", "-v", "src"] → { port: 8080, verbose: true, files: ["src"] }
// Defaults: port 3000, verbose false. `-v` is short for `--verbose`.
export function parseCli(args: string[]): { port: number; verbose: boolean; files: string[] } {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      port: { type: "string", default: "3000" },
      verbose: { type: "boolean", short: "v", default: false },
    },
  });
  return { port: Number(values.port), verbose: values.verbose, files: positionals };
}

// How long fn takes to run (it is synchronous), in milliseconds.
export function duration(fn: () => void): number {
  const start = performance.now();
  fn();
  return performance.now() - start;
}
