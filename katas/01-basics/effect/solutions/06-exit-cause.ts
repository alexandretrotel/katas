// API (effect): Effect.die · Effect.orDie · Effect.exit · Effect.catchDefect · Effect.runPromiseExit · Exit.isSuccess · Cause.hasFails · Cause.findErrorOption
import { Cause, Effect, Exit, Option } from "effect";

// A bug: it dies with new Error(message). This is not a typed error.
export function bug(message: string): Effect.Effect<never> {
  return Effect.die(new Error(message));
}

// The typed errors of the effect become defects.
export function mustWork<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<A> {
  return Effect.orDie(effect);
}

// "success", "failure" for a typed error, or "defect" for anything else.
export function outcome<A, E>(
  effect: Effect.Effect<A, E>,
): Effect.Effect<"success" | "failure" | "defect"> {
  return Effect.exit(effect).pipe(
    Effect.map((exit) => {
      if (Exit.isSuccess(exit)) {
        return "success";
      }
      return Cause.hasFails(exit.cause) ? "failure" : "defect";
    }),
  );
}

// A defect becomes the value "recovered". Typed errors stay.
export function rescue<E>(effect: Effect.Effect<string, E>): Effect.Effect<string, E> {
  return effect.pipe(Effect.catchDefect(() => Effect.succeed("recovered")));
}

// Runs the effect. The promise never rejects: it gives an Exit.
export function runToExit<A, E>(effect: Effect.Effect<A, E>): Promise<Exit.Exit<A, E>> {
  return Effect.runPromiseExit(effect);
}

// The typed error inside the exit, or none for a success or a defect.
export function errorOf<A, E>(exit: Exit.Exit<A, E>): Option.Option<E> {
  return Exit.isFailure(exit) ? Cause.findErrorOption(exit.cause) : Option.none();
}
