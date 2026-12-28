// API (effect): Stream.fromIterable · Stream.runCollect · Stream.map · Stream.filter · Stream.iterate · Stream.take · Stream.runFold · Stream.mapEffect · Stream.splitLines
import { Effect, Stream } from "effect";

// Makes a stream from the items, runs it, and returns all the values.
export function collect<A>(items: Iterable<A>): Effect.Effect<A[]> {
  return Stream.runCollect(Stream.fromIterable(items));
}

// Keeps the even numbers, and multiplies each of them by itself.
export function evenSquares(numbers: Stream.Stream<number>): Stream.Stream<number> {
  return numbers.pipe(
    Stream.filter((n) => n % 2 === 0),
    Stream.map((n) => n * n),
  );
}

// The first `count` powers of 2: 1, 2, 4, 8... Start from a stream with no end.
export function powersOfTwo(count: number): Effect.Effect<number[]> {
  return Stream.iterate(1, (n) => n * 2).pipe(Stream.take(count), Stream.runCollect);
}

// The sum of all the numbers of the stream.
export function sum<E>(numbers: Stream.Stream<number, E>): Effect.Effect<number, E> {
  return Stream.runFold(
    numbers,
    () => 0,
    (total, n) => total + n,
  );
}

// Calls load for each id of the stream. The result is still a stream.
export function loadEach<A, E>(
  ids: Stream.Stream<number>,
  load: (id: number) => Effect.Effect<A, E>,
): Stream.Stream<A, E> {
  return Stream.mapEffect(ids, load);
}

// The chunks cut the text anywhere. Returns the lines.
export function lines(chunks: Stream.Stream<string>): Effect.Effect<string[]> {
  return chunks.pipe(Stream.splitLines, Stream.runCollect);
}
