// API (effect): Effect.forkChild · Fiber.join · Fiber.interrupt · Effect.race · Deferred.make · Deferred.succeed · Deferred.await
import { Deferred, Effect, Fiber } from "effect";

// Starts the effect in a fiber, then waits for its value.
export function inBackground<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<A, E> {
  return Effect.gen(function* () {
    const fiber = yield* Effect.forkChild(effect);
    return yield* Fiber.join(fiber);
  });
}

// Starts a and b in two fibers, so they run at the same time. Returns both values.
export function together<A, B, E>(
  a: Effect.Effect<A, E>,
  b: Effect.Effect<B, E>,
): Effect.Effect<[A, B], E> {
  return Effect.gen(function* () {
    const fiberA = yield* Effect.forkChild(a);
    const fiberB = yield* Effect.forkChild(b);
    return [yield* Fiber.join(fiberA), yield* Fiber.join(fiberB)];
  });
}

// Starts the effect in a fiber, waits 10 milliseconds, then interrupts it.
export function startThenStop<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<void> {
  return Effect.gen(function* () {
    const fiber = yield* Effect.forkChild(effect);
    yield* Effect.sleep("10 millis");
    yield* Fiber.interrupt(fiber);
  });
}

// The value of the faster effect. The slower one is interrupted.
export function fastest<A, E>(a: Effect.Effect<A, E>, b: Effect.Effect<A, E>): Effect.Effect<A, E> {
  return Effect.race(a, b);
}

// A fiber waits for a Deferred and returns its value multiplied by 2.
// Start this fiber first, then give `value` to the Deferred, then join the fiber.
export function handoff(value: number): Effect.Effect<number> {
  return Effect.gen(function* () {
    const deferred = yield* Deferred.make<number>();
    const fiber = yield* Effect.forkChild(Deferred.await(deferred).pipe(Effect.map((n) => n * 2)));
    yield* Deferred.succeed(deferred, value);
    return yield* Fiber.join(fiber);
  });
}

// Waits until the gate opens, then runs the effect.
export function afterGate<A, E>(
  gate: Deferred.Deferred<void>,
  effect: Effect.Effect<A, E>,
): Effect.Effect<A, E> {
  return Deferred.await(gate).pipe(Effect.andThen(effect));
}
