// API (effect): Effect.die · Effect.orDie · Effect.exit · Effect.catchDefect · Effect.runPromiseExit · Exit.isSuccess · Cause.hasFails · Cause.findErrorOption
import { Cause, Effect, Exit, Option } from "effect";

// A bug: it dies with new Error(message). This is not a typed error.
export function bug(message: string): Effect.Effect<never> {
  throw new Error("TODO");
}

// The typed errors of the effect become defects.
export function mustWork<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<A> {
  throw new Error("TODO");
}

// "success", "failure" for a typed error, or "defect" for anything else.
export function outcome<A, E>(
  effect: Effect.Effect<A, E>,
): Effect.Effect<"success" | "failure" | "defect"> {
  throw new Error("TODO");
}

// A defect becomes the value "recovered". Typed errors stay.
export function rescue<E>(effect: Effect.Effect<string, E>): Effect.Effect<string, E> {
  throw new Error("TODO");
}

// Runs the effect. The promise never rejects: it gives an Exit.
export function runToExit<A, E>(effect: Effect.Effect<A, E>): Promise<Exit.Exit<A, E>> {
  throw new Error("TODO");
}

// The typed error inside the exit, or none for a success or a defect.
export function errorOf<A, E>(exit: Exit.Exit<A, E>): Option.Option<E> {
  throw new Error("TODO");
}
