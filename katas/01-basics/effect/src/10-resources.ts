// API (effect): Effect.ensuring · Effect.acquireRelease · Effect.scoped · Effect.addFinalizer · Effect.acquireUseRelease · Effect.onExit
import { Effect, Exit, Scope } from "effect";

export type File = { readonly name: string };

// Runs the effect, then always adds "cleanup" to the log: success or failure.
export function withCleanup<A, E>(effect: Effect.Effect<A, E>, log: string[]): Effect.Effect<A, E> {
  throw new Error("TODO");
}

// Opens a file: logs "open a.txt". When the scope closes, it logs "close a.txt".
export function open(name: string, log: string[]): Effect.Effect<File, never, Scope.Scope> {
  throw new Error("TODO");
}

// Opens the file with `open`, logs "read a.txt", then closes it. Returns the name.
export function read(name: string, log: string[]): Effect.Effect<string> {
  throw new Error("TODO");
}

// Opens the two files in the same scope, logs "copy", then closes them.
export function copy(from: string, to: string, log: string[]): Effect.Effect<void> {
  throw new Error("TODO");
}

// Logs "start" now, and "end" when the scope closes.
export function span(log: string[]): Effect.Effect<void, never, Scope.Scope> {
  throw new Error("TODO");
}

// Logs "acquire", calls use with "resource", then always logs "release". No scope here.
export function bracket<A, E>(
  use: (resource: string) => Effect.Effect<A, E>,
  log: string[],
): Effect.Effect<A, E> {
  throw new Error("TODO");
}

// After the effect, logs "success" or "failure".
export function logExit<A, E>(effect: Effect.Effect<A, E>, log: string[]): Effect.Effect<A, E> {
  throw new Error("TODO");
}
