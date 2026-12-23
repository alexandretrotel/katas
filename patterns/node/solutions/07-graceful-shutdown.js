// API: process.on("SIGTERM") · server.close · server.closeAllConnections · once · Promise.race
// When a server must stop, it finishes the current requests first.
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

// Calls stop(signal) on the first SIGTERM or SIGINT, and ignores the next ones.
// `target` is `process` in a real app.
export function onStop(target, stop) {
  let stopping = false;
  for (const signal of ["SIGTERM", "SIGINT"]) {
    target.on(signal, () => {
      if (stopping) return;
      stopping = true;
      stop(signal);
    });
  }
}

// Stops accepting connections, and waits for the current requests. Returns "clean".
// After `ms`, if they are not finished, closes all the connections. Returns "forced".
export async function closeServer(server, ms) {
  const closed = once(server, "close").then(() => "clean");
  server.close();
  const result = await Promise.race([closed, sleep(ms, "forced", { ref: false })]);
  if (result === "forced") server.closeAllConnections();
  return result;
}

// Runs the async steps one by one, in order (server, then queue, then database...).
// If a step fails, still runs the next ones. Returns the list of errors.
export async function runSteps(steps) {
  const errors = [];
  for (const step of steps) {
    try {
      await step();
    } catch (error) {
      errors.push(error);
    }
  }
  return errors;
}
