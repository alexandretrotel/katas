// API (effect): Ref.make · Ref.get · Ref.set · Ref.update · Ref.updateAndGet · Ref.getAndUpdate · Ref.getAndSet · Ref.modify
import { Effect, Ref } from "effect";

// A new counter that starts at 10.
export function makeCounter(): Effect.Effect<Ref.Ref<number>> {
  throw new Error("TODO");
}

// Adds 1 to the counter.
export function increment(counter: Ref.Ref<number>): Effect.Effect<void> {
  throw new Error("TODO");
}

// Adds 1 to the counter, and returns the new value.
export function incrementAndGet(counter: Ref.Ref<number>): Effect.Effect<number> {
  throw new Error("TODO");
}

// Returns the current id, then adds 1 for the next call.
export function nextId(ids: Ref.Ref<number>): Effect.Effect<number> {
  throw new Error("TODO");
}

// Puts the new value in the ref, and returns the old one.
export function swap<A>(ref: Ref.Ref<A>, value: A): Effect.Effect<A> {
  throw new Error("TODO");
}

// Removes the first item of the list and returns it. With an empty list, it returns undefined.
export function shift<A>(list: Ref.Ref<readonly A[]>): Effect.Effect<A | undefined> {
  throw new Error("TODO");
}

// Adds all the numbers in a Ref, with all the updates at the same time. Returns the sum.
export function sum(numbers: readonly number[]): Effect.Effect<number> {
  throw new Error("TODO");
}
