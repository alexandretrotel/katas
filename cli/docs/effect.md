## Effect.succeed

An effect that succeeds with a value you already have.

```ts
Effect.succeed(42); // Effect<number>
```

## Effect.fail

An effect that fails with a typed error. The error is the second type.

```ts
Effect.fail("empty"); // Effect<never, string>
```

## Effect.sync

Wraps code that is not async and does not throw. It runs each time the effect runs.

```ts
const now = Effect.sync(() => Date.now());
```

## Effect.try

Wraps code that can throw. `catch` turns what was thrown into a typed error.

```ts
Effect.try({
  try: () => JSON.parse(text) as unknown,
  catch: () => "invalid json",
}); // Effect<unknown, string>
```

## Effect.promise

Wraps a promise that never rejects. Give a function, so nothing starts before the effect runs.

```ts
Effect.promise(() => Promise.resolve(1)); // Effect<number>
```

## Effect.tryPromise

Wraps a promise that can reject. `catch` turns the rejection into a typed error.

```ts
Effect.tryPromise({
  try: () => fetch(url),
  catch: (error) => String(error),
}); // Effect<Response, string>
```

## Effect.runSync

Runs an effect now and returns its value. It throws if the effect fails or is async.

```ts
Effect.runSync(Effect.succeed(1)); // 1
```

## Effect.runPromise

Runs an effect and returns a promise. The promise rejects if the effect fails.

```ts
await Effect.runPromise(Effect.succeed(1)); // 1
```

## pipe

Each effect has `.pipe`. It gives the effect to the first function, the result to the next one, and so on.

```ts
Effect.succeed(1).pipe(
  Effect.map((n) => n + 1),
  Effect.map((n) => n * 10),
); // 20
```

## Effect.map

Changes the value with a normal function. Errors pass through.

```ts
Effect.succeed(2).pipe(Effect.map((n) => n * 2)); // 4
```

## Effect.flatMap

Like `map`, but the function returns an effect. Its errors are added to the error type.

```ts
parse("10").pipe(Effect.flatMap((n) => half(n))); // 5
```

## Effect.andThen

Runs another effect after this one. Give an effect, or a function that returns an effect.

```ts
parse("10").pipe(Effect.andThen(half), Effect.andThen(Effect.log("done")));
```

## Effect.tap

Runs an effect with the value, then keeps the first value.

```ts
Effect.succeed(1).pipe(Effect.tap((n) => Effect.log(n))); // 1
```

## Effect.as

Replaces the value with a constant.

```ts
Effect.succeed(1).pipe(Effect.as("done")); // "done"
```

## Effect.zip

Runs two effects in order and returns both values in a tuple.

```ts
Effect.zip(Effect.succeed(1), Effect.succeed("a")); // [1, "a"]
```

## Effect.zipWith

Like `zip`, with a function that joins the two values.

```ts
Effect.zipWith(Effect.succeed(2), Effect.succeed(3), (a, b) => a + b); // 5
```

## Effect.gen

Writes an effect like an async function. The generator runs each time the effect runs.

```ts
Effect.gen(function* () {
  const n = yield* parse("10");
  return n + 1;
}); // Effect<number, string>
```

## yield*

In a generator, `yield*` is like `await`: it runs an effect and gives its value. If the effect fails, the generator stops there.

```ts
Effect.gen(function* () {
  const n = yield* parse("10");
  const m = yield* half(n);
});
```

## Fail in a generator

Yield a failing effect and return it. The `return` tells TypeScript that the code stops here.

```ts
Effect.gen(function* () {
  if (b === 0) {
    return yield* Effect.fail("division by zero");
  }
});
```

## Loops in a generator

`for`, `while` and `if` work as usual. A `return` in a loop stops the effect: the next effects never run.

```ts
Effect.gen(function* () {
  for (const item of items) {
    sum += yield* priceOf(item);
  }
});
```

## Data.TaggedError

A class of errors with a `_tag` field. The fields go in the type argument.

```ts
class NotFound extends Data.TaggedError("NotFound")<{ readonly id: number }> {}

Effect.fail(new NotFound({ id: 3 })); // Effect<never, NotFound>
```

## Effect.catch

Handles all the typed errors. The function returns the effect to run in place.

```ts
effect.pipe(Effect.catch((error) => Effect.succeed("guest")));
```

## Effect.catchTag

Handles the errors with one tag. The other errors stay in the error type.

```ts
effect.pipe(Effect.catchTag("NotFound", (error) => Effect.succeed(error.id)));
```

## Effect.catchTags

Handles several tags, with one function for each.

```ts
effect.pipe(
  Effect.catchTags({
    NotFound: (error) => Effect.succeed("missing"),
    Forbidden: (error) => Effect.succeed("denied"),
  }),
);
```

## Effect.mapError

Changes the error and keeps the failure.

```ts
effect.pipe(Effect.mapError((error) => error._tag)); // Effect<A, string>
```

## Effect.orElseSucceed

Replaces any failure with a value.

```ts
Effect.fail("no").pipe(Effect.orElseSucceed(() => 0)); // 0
```

## Effect.match

One function for the success and one for the failure. The result never fails.

```ts
effect.pipe(
  Effect.match({
    onSuccess: (value) => "ok",
    onFailure: (error) => "error",
  }),
);
```

## Option.fromNullishOr

`null` and `undefined` become none. Any other value becomes some.

```ts
Option.fromNullishOr(["a"][0]); // some("a")
Option.fromNullishOr([][0]); // none
```

## Option.map

Changes the value if there is one.

```ts
Option.map(Option.some(2), (n) => n * 2); // some(4)
```

## Option.getOrElse

The value, or the result of the function for none.

```ts
Option.getOrElse(Option.none(), () => 3000); // 3000
```

## Option.match

One function for each case.

```ts
Option.match(option, {
  onNone: () => "none",
  onSome: (value) => `some ${value}`,
});
```

## Result.succeed and fail

A Result is a success or a failure, as a plain value. Nothing runs.

```ts
Result.succeed(42); // Result<number, never>
Result.fail("invalid"); // Result<never, string>
```

## Result.match

One function for each case.

```ts
Result.match(result, {
  onSuccess: (value) => `ok ${value}`,
  onFailure: (error) => `error: ${error}`,
});
```

## Effect.result

Moves the error into the value. The new effect never fails.

```ts
Effect.result(Effect.fail("no")); // Effect<Result<never, string>>
```

## Effect.fromOption

Some becomes a success. None becomes a failure with `NoSuchElementError`.

```ts
Effect.fromOption(Option.some(1)); // Effect<number, NoSuchElementError>
```

## Effect.die

Stops with a defect: a bug that is not in the error type.

```ts
Effect.die(new Error("boom")); // Effect<never>
```

## Effect.orDie

Turns the typed errors into defects. The error type becomes `never`.

```ts
Effect.fail("no").pipe(Effect.orDie); // Effect<never>
```

## Effect.exit

Moves the full outcome into the value: an Exit. The new effect never fails.

```ts
Effect.gen(function* () {
  const exit = yield* Effect.exit(effect); // Exit<A, E>
});
```

## Effect.catchDefect

Handles the defects. The typed errors are not touched.

```ts
effect.pipe(Effect.catchDefect((defect) => Effect.succeed("recovered")));
```

## Effect.runPromiseExit

Runs an effect. The promise never rejects: it gives an Exit.

```ts
const exit = await Effect.runPromiseExit(Effect.fail("no"));
```

## Exit.isSuccess

An Exit is a success with a `value`, or a failure with a `cause`.

```ts
if (Exit.isSuccess(exit)) {
  exit.value;
} else {
  exit.cause;
}
```

## Cause.hasFails

A cause says why an effect stopped. This is true when it contains a typed error.

```ts
Cause.hasFails(exit.cause); // false for a defect
```

## Cause.findErrorOption

The first typed error of a cause, as an Option.

```ts
Cause.findErrorOption(exit.cause); // some("no")
```

## Effect.all

Runs many effects and collects the values. It keeps the shape: a tuple, an array or an object.

```ts
Effect.all([Effect.succeed(1), Effect.succeed("a")]); // [1, "a"]
Effect.all({ id: Effect.succeed(1), name: Effect.succeed("a") }); // { id: 1, name: "a" }
```

## Effect.forEach

Calls a function for each item and collects the values, in order.

```ts
Effect.forEach([1, 2, 3], (id) => load(id)); // Effect<User[]>
```

## concurrency

By default the effects run one after the other. This option of `all` and `forEach` runs several at the same time.

```ts
Effect.forEach(ids, load, { concurrency: 2 });
Effect.all(effects, { concurrency: "unbounded" });
```

## mode: "result"

With this option, `Effect.all` does not stop at the first failure. Each effect gives a Result.

```ts
Effect.all([Effect.succeed(1), Effect.fail("no")], { mode: "result" });
// [Result.succeed(1), Result.fail("no")]
```

## Effect.partition

Like `forEach`, but it never fails. The values come first, the errors second.

```ts
Effect.partition([1, 2], check); // Effect<[values: A[], errors: E[]]>
```

## Effect.firstSuccessOf

Tries the effects in order, until one succeeds. If all fail, it fails with the last error.

```ts
Effect.firstSuccessOf([Effect.fail("a"), Effect.succeed(2)]); // 2
```

## Context.Service

A service is a class with a name and the type of what it gives. An effect that uses it has the class in its third type.

```ts
class Dice extends Context.Service<
  Dice,
  {
    readonly roll: Effect.Effect<number>;
  }
>()("katas/Dice") {}
```

## yield* Service

In a generator, yield the class to get the service.

```ts
Effect.gen(function* () {
  const dice = yield* Dice;
  const n = yield* dice.roll;
});
```

## Service.of

Builds a value of the service. It only checks the type.

```ts
Dice.of({ roll: Effect.succeed(4) });
```

## Effect.provideService

Gives one service to an effect. The service leaves the third type.

```ts
effect.pipe(Effect.provideService(Dice, Dice.of({ roll: Effect.succeed(4) })));
```

## Layer.succeed

A layer is a recipe that builds services. This one gives a service that is ready.

```ts
Layer.succeed(Settings, Settings.of({ url: "db://test" })); // Layer<Settings>
```

## Layer.effect

Builds a service with an effect. The services this effect uses become the needs of the layer.

```ts
Layer.effect(
  Database,
  Effect.gen(function* () {
    const settings = yield* Settings;
    return Database.of({ query: (sql) => Effect.succeed(sql) });
  }),
); // Layer<Database, never, Settings>
```

## Layer.provide

Gives a layer what it needs. The result gives only the services of the first layer.

```ts
databaseLayer.pipe(Layer.provide(settingsLayer)); // Layer<Database>
```

## Layer.provideMerge

Like `Layer.provide`, but the result gives the services of both layers.

```ts
databaseLayer.pipe(Layer.provideMerge(settingsLayer)); // Layer<Database | Settings>
```

## Effect.provide

Gives a layer to an effect. The layer is built when the effect runs.

```ts
effect.pipe(Effect.provide(appLayer)); // no more needs
```

## Context.Reference

A service with a default value. It is never in the needs of an effect. Read it with `yield*`, and replace it with `Effect.provideService`.

```ts
const Prefix = Context.Reference<string>("katas/Prefix", { defaultValue: () => "> " });

Effect.gen(function* () {
  const prefix = yield* Prefix; // "> "
});
```

## Effect.ensuring

Runs a second effect after the first one: on success, on failure and on interruption.

```ts
effect.pipe(Effect.ensuring(Effect.log("cleanup")));
```

## Effect.acquireRelease

A resource with its cleanup. The release runs when the scope closes, so the effect needs a `Scope`.

```ts
Effect.acquireRelease(
  Effect.sync(() => openFile(name)),
  (file) => Effect.sync(() => file.close()),
); // Effect<File, never, Scope>
```

## Effect.scoped

Creates a scope for an effect, and closes it at the end. The releases run in the opposite order.

```ts
Effect.scoped(
  Effect.gen(function* () {
    const file = yield* open("a.txt");
    return file.name;
  }),
); // Effect<string>
```

## Effect.addFinalizer

Adds an effect to run when the scope closes.

```ts
Effect.gen(function* () {
  yield* Effect.addFinalizer(() => Effect.log("end"));
});
```

## Effect.acquireUseRelease

Acquire, use, release, in one call and with no scope. The release always runs.

```ts
Effect.acquireUseRelease(
  acquire,
  (resource) => use(resource),
  (resource) => release(resource),
);
```

## Effect.onExit

Runs an effect at the end, with the Exit of the first one.

```ts
effect.pipe(Effect.onExit((exit) => Effect.log(Exit.isSuccess(exit))));
```

## Ref.make

A Ref is a box with a value that can change. Making one is an effect, so each run has its own box.

```ts
Effect.gen(function* () {
  const counter = yield* Ref.make(0); // Ref<number>
});
```

## Ref.get and set

Reads the value, or replaces it.

```ts
Effect.gen(function* () {
  yield* Ref.set(counter, 5);
  yield* Ref.get(counter); // 5
});
```

## Ref.update

Changes the value with a function. No other fiber can change it in the middle.

```ts
Effect.gen(function* () {
  yield* Ref.update(counter, (n) => n + 1);
});
```

## Ref.updateAndGet

Changes the value and returns the new one.

```ts
Effect.gen(function* () {
  yield* Ref.updateAndGet(counter, (n) => n + 1); // the new value
});
```

## Ref.getAndUpdate

Changes the value and returns the old one.

```ts
Effect.gen(function* () {
  yield* Ref.getAndUpdate(counter, (n) => n + 1); // the old value
});
```

## Ref.getAndSet

Replaces the value and returns the old one.

```ts
Effect.gen(function* () {
  yield* Ref.getAndSet(ref, "new"); // "old"
});
```

## Ref.modify

The function returns two things: what to return, and the new value.

```ts
Effect.gen(function* () {
  yield* Ref.modify(counter, (n) => [`was ${n}`, n + 1]); // "was 0"
});
```

## Effect.forkChild

Starts an effect in a new fiber and continues at once. The fiber is stopped when its parent ends.

```ts
Effect.gen(function* () {
  const fiber = yield* Effect.forkChild(effect); // Fiber<A, E>
});
```

## Fiber.join

Waits for a fiber. It gives its value, or fails with its error.

```ts
Effect.gen(function* () {
  const value = yield* Fiber.join(fiber);
});
```

## Fiber.interrupt

Stops a fiber and waits until its cleanup is done.

```ts
Effect.gen(function* () {
  yield* Fiber.interrupt(fiber);
});
```

## Effect.race

Runs two effects at the same time. The first success wins, and the other one is interrupted.

```ts
Effect.race(slow, fast);
```

## Deferred

A value that is set one time, later. Fibers can wait for it.

```ts
Effect.gen(function* () {
  const deferred = yield* Deferred.make<number>();
  yield* Deferred.succeed(deferred, 42);
  yield* Deferred.await(deferred); // 42
});
```

## Duration

A length of time. Many functions also accept a number of milliseconds or a string.

```ts
Duration.millis(500);
Duration.toMillis(Duration.fromInputUnsafe("2 seconds")); // 2000
Duration.sum(Duration.seconds(1), Duration.millis(500)); // 1500 ms
```

## Effect.sleep

Waits without blocking the thread.

```ts
Effect.gen(function* () {
  yield* Effect.sleep("100 millis");
});
```

## Effect.delay

The same effect, but it starts later.

```ts
effect.pipe(Effect.delay("100 millis"));
```

## Effect.timeout

Interrupts an effect that takes too long. It then fails with a `TimeoutError`.

```ts
effect.pipe(Effect.timeout("1 second")); // Effect<A, E | TimeoutError>
```

## Effect.timeoutOption

Like `timeout`, but a timeout gives none and is not an error.

```ts
effect.pipe(Effect.timeoutOption("1 second")); // Effect<Option<A>, E>
```

## Effect.timed

Returns the time the effect took, with its value.

```ts
Effect.gen(function* () {
  const [duration, value] = yield* Effect.timed(effect);
});
```

## Effect.retry

Runs the effect again when it fails. With `times: 3`, it runs 4 times at most.

```ts
effect.pipe(Effect.retry({ times: 3 }));
```

## Retry options

`while` and `until` look at the error to decide. `schedule` sets the wait between two runs. They work together with `times`.

```ts
effect.pipe(Effect.retry({ while: (error) => error._tag === "Busy", times: 5 }));
effect.pipe(Effect.retry({ schedule: Schedule.spaced("1 second"), times: 3 }));
```

## Schedule.exponential

A schedule with a wait that doubles each time: 100 ms, 200 ms, 400 ms...

```ts
Schedule.exponential("100 millis");
```

## Effect.repeat

Runs the effect again when it succeeds. It takes a schedule, or options like `retry`: here `until` looks at the value.

```ts
effect.pipe(Effect.repeat(Schedule.recurs(2))); // 3 runs
check.pipe(Effect.repeat({ until: (ready) => ready }));
```

## Schedule.recurs

A schedule that allows a number of extra runs, with no wait.

```ts
Schedule.recurs(3);
```

## Schedule.spaced

A schedule with the same wait each time, and no end.

```ts
Schedule.spaced("1 second");
```

## Schema.Struct

A schema describes a value. It can check unknown data and give it a type.

```ts
const User = Schema.Struct({ name: Schema.String, age: Schema.Number });
type User = typeof User.Type; // { readonly name: string; readonly age: number }
```

## Schema.decodeUnknownSync

Makes a function that checks an input. It returns the typed value, or throws.

```ts
Schema.decodeUnknownSync(User)({ name: "ada", age: 36 });
```

## Schema.decodeUnknownOption

The same check, but a bad input gives none.

```ts
Schema.decodeUnknownOption(User)(input); // Option<User>
```

## Schema.decodeUnknownEffect

The same check, as an effect. A bad input fails with a `SchemaError`.

```ts
Schema.decodeUnknownEffect(User)(input); // Effect<User, SchemaError>
```

## Schema.is

Makes a type guard: a function that answers true or false.

```ts
Schema.is(Schema.String)("a"); // true
```

## Schema.Literals

One of several exact values.

```ts
Schema.Literals(["admin", "member"]); // "admin" | "member"
```

## Schema.Array

A list where each item matches a schema.

```ts
Schema.Array(Schema.Number); // readonly number[]
```

## Schema.check

Adds a rule to a schema. `Schema.Int` is a whole number.

```ts
Schema.String.check(Schema.isMinLength(1));
Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 10 }));
```

## Schema.FiniteFromString

A schema that also converts: the input is a string, the result is a number.

```ts
Schema.decodeUnknownSync(Schema.FiniteFromString)("42"); // 42
```

## Schema.encodeSync

The opposite of decode: from the typed value back to the input format.

```ts
Schema.encodeSync(Schema.FiniteFromString)(42); // "42"
```

## Stream.fromIterable

A stream gives many values over time. This one gives the items of a list. `Stream.make(1, 2, 3)` does the same with arguments.

```ts
Stream.fromIterable([1, 2, 3]); // Stream<number>
```

## Stream.runCollect

Runs a stream and returns all its values in an array.

```ts
Stream.runCollect(Stream.make(1, 2, 3)); // Effect<number[]>
```

## Stream.map and filter

Like the array methods. Nothing runs until the stream runs.

```ts
stream.pipe(
  Stream.filter((n) => n > 1),
  Stream.map((n) => n * 10),
);
```

## Stream.iterate

A stream with no end: a first value, then a function to get the next one.

```ts
Stream.iterate(1, (n) => n + 1); // 1, 2, 3...
```

## Stream.take

Keeps the first values, then ends the stream.

```ts
Stream.iterate(1, (n) => n + 1).pipe(Stream.take(3)); // 1, 2, 3
```

## Stream.runFold

Runs a stream and reduces its values to one. The first value comes from a function.

```ts
Stream.runFold(
  stream,
  () => 0,
  (total, n) => total + n,
);
```

## Stream.mapEffect

Like `map`, but the function returns an effect. Its errors go into the stream.

```ts
Stream.mapEffect(ids, (id) => load(id)); // Stream<User, LoadError>
```

## Stream.splitLines

Turns a stream of text chunks into a stream of lines.

```ts
Stream.make("a\nb", "c").pipe(Stream.splitLines); // "a", "bc"
```
