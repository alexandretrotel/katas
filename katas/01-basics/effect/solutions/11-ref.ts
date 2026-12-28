// API (effect): Ref.make · Ref.get · Ref.set · Ref.update · Ref.updateAndGet · Ref.getAndUpdate · Ref.getAndSet · Ref.modify
import { Effect, Ref } from "effect";

// A new counter that starts at 10.
export function makeCounter(): Effect.Effect<Ref.Ref<number>> {
  return Ref.make(10);
}

// Adds 1 to the counter.
export function increment(counter: Ref.Ref<number>): Effect.Effect<void> {
  return Ref.update(counter, (n) => n + 1);
}

// Adds 1 to the counter, and returns the new value.
export function incrementAndGet(counter: Ref.Ref<number>): Effect.Effect<number> {
  return Ref.updateAndGet(counter, (n) => n + 1);
}

// Returns the current id, then adds 1 for the next call.
export function nextId(ids: Ref.Ref<number>): Effect.Effect<number> {
  return Ref.getAndUpdate(ids, (n) => n + 1);
}

// Puts the new value in the ref, and returns the old one.
export function swap<A>(ref: Ref.Ref<A>, value: A): Effect.Effect<A> {
  return Ref.getAndSet(ref, value);
}

// Removes the first item of the list and returns it. With an empty list, it returns undefined.
export function shift<A>(list: Ref.Ref<readonly A[]>): Effect.Effect<A | undefined> {
  return Ref.modify(list, (items) => [items[0], items.slice(1)]);
}

// Adds all the numbers in a Ref, with all the updates at the same time. Returns the sum.
export function sum(numbers: readonly number[]): Effect.Effect<number> {
  return Effect.gen(function* () {
    const total = yield* Ref.make(0);
    yield* Effect.forEach(numbers, (n) => Ref.update(total, (sum) => sum + n), {
      concurrency: "unbounded",
      discard: true,
    });
    return yield* Ref.get(total);
  });
}
