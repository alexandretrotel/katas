// API: process.on("SIGTERM") · server.close · server.closeAllConnections · once · Promise.race
// When a server must stop, it finishes the current requests first.
import type { Server } from "node:http";
import { type EventEmitter, once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

type StopSignal = "SIGTERM" | "SIGINT";

// Calls stop(signal) on the first SIGTERM or SIGINT, and ignores the next ones.
// `target` is `process` in a real app.
export function onStop(target: EventEmitter, stop: (signal: StopSignal) => void): void {
  let stopping = false;
  for (const signal of ["SIGTERM", "SIGINT"] as const) {
    target.on(signal, () => {
      if (stopping) return;
      stopping = true;
      stop(signal);
    });
  }
}

// Stops accepting connections, and waits for the current requests. Returns "clean".
// After `ms`, if they are not finished, closes all the connections. Returns "forced".
export async function closeServer(server: Server, ms: number): Promise<"clean" | "forced"> {
  const closed = once(server, "close").then(() => "clean" as const);
  server.close();
  const result = await Promise.race([closed, sleep(ms, "forced" as const, { ref: false })]);
  if (result === "forced") server.closeAllConnections();
  return result;
}

// Runs the async steps one by one, in order (server, then queue, then database...).
// If a step fails, still runs the next ones. Returns the list of errors.
export async function runSteps(steps: (() => Promise<unknown>)[]): Promise<unknown[]> {
  const errors: unknown[] = [];
  for (const step of steps) {
    try {
      await step();
    } catch (error) {
      errors.push(error);
    }
  }
  return errors;
}
