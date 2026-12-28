// API (effect): Effect.retry · Effect.repeat · times · while · until · Schedule.recurs · Schedule.spaced · Schedule.exponential
import { Data, Effect, Schedule } from "effect";

export class Busy extends Data.TaggedError("Busy")<{}> {}
export class Broken extends Data.TaggedError("Broken")<{}> {}

// Tries again after a failure: 3 retries at most, so 4 runs.
export function retryThree<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<A, E> {
  return effect.pipe(Effect.retry({ times: 3 }));
}

// Same, but it waits 1 millisecond, then 2, then 4 between the runs.
export function retryWithBackoff<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<A, E> {
  return effect.pipe(Effect.retry({ schedule: Schedule.exponential("1 millis"), times: 3 }));
}

// Tries again only while the error is Busy, 5 retries at most. Broken fails at once.
export function retryBusy<A>(
  effect: Effect.Effect<A, Busy | Broken>,
): Effect.Effect<A, Busy | Broken> {
  return effect.pipe(Effect.retry({ while: (error) => error._tag === "Busy", times: 5 }));
}

// Tries again 2 times. If it still fails, the value is `fallback`.
export function retryOr<A, E>(effect: Effect.Effect<A, E>, fallback: A): Effect.Effect<A> {
  return effect.pipe(
    Effect.retry({ times: 2 }),
    Effect.orElseSucceed(() => fallback),
  );
}

// Runs the effect one time, then `times` more times.
export function again<A, E>(effect: Effect.Effect<A, E>, times: number): Effect.Effect<void, E> {
  return effect.pipe(Effect.repeat(Schedule.recurs(times)), Effect.asVoid);
}

// Runs check every millisecond until it gives true.
export function poll<E>(check: Effect.Effect<boolean, E>): Effect.Effect<void, E> {
  return check.pipe(
    Effect.repeat({ schedule: Schedule.spaced("1 millis"), until: (ready) => ready }),
    Effect.asVoid,
  );
}
