// API (effect): Effect.ensuring · Effect.acquireRelease · Effect.scoped · Effect.addFinalizer · Effect.acquireUseRelease · Effect.onExit
import { Effect, Exit, Scope } from "effect";

export type File = { readonly name: string };

// Runs the effect, then always adds "cleanup" to the log: success or failure.
export function withCleanup<A, E>(effect: Effect.Effect<A, E>, log: string[]): Effect.Effect<A, E> {
  return effect.pipe(Effect.ensuring(Effect.sync(() => log.push("cleanup"))));
}

// Opens a file: logs "open a.txt". When the scope closes, it logs "close a.txt".
export function open(name: string, log: string[]): Effect.Effect<File, never, Scope.Scope> {
  return Effect.acquireRelease(
    Effect.sync(() => {
      log.push(`open ${name}`);
      return { name };
    }),
    (file) => Effect.sync(() => log.push(`close ${file.name}`)),
  );
}

// Opens the file with `open`, logs "read a.txt", then closes it. Returns the name.
export function read(name: string, log: string[]): Effect.Effect<string> {
  return Effect.scoped(
    Effect.gen(function* () {
      const file = yield* open(name, log);
      log.push(`read ${file.name}`);
      return file.name;
    }),
  );
}

// Opens the two files in the same scope, logs "copy", then closes them.
export function copy(from: string, to: string, log: string[]): Effect.Effect<void> {
  return Effect.scoped(
    Effect.gen(function* () {
      yield* open(from, log);
      yield* open(to, log);
      log.push("copy");
    }),
  );
}

// Logs "start" now, and "end" when the scope closes.
export function span(log: string[]): Effect.Effect<void, never, Scope.Scope> {
  return Effect.gen(function* () {
    log.push("start");
    yield* Effect.addFinalizer(() => Effect.sync(() => log.push("end")));
  });
}

// Logs "acquire", calls use with "resource", then always logs "release". No scope here.
export function bracket<A, E>(
  use: (resource: string) => Effect.Effect<A, E>,
  log: string[],
): Effect.Effect<A, E> {
  return Effect.acquireUseRelease(
    Effect.sync(() => {
      log.push("acquire");
      return "resource";
    }),
    use,
    () => Effect.sync(() => log.push("release")),
  );
}

// After the effect, logs "success" or "failure".
export function logExit<A, E>(effect: Effect.Effect<A, E>, log: string[]): Effect.Effect<A, E> {
  return effect.pipe(
    Effect.onExit((exit) =>
      Effect.sync(() => log.push(Exit.isSuccess(exit) ? "success" : "failure")),
    ),
  );
}
