## 01-basics/effect/01-create-run

`Effect.succeed` takes a value. Compute it first.
It is the opposite of `Effect.succeed`.
`Effect.succeed(f())` calls f too early. One function takes f itself.
`Effect.try` takes an object with `try` and `catch`. What `catch` returns is the error.
`Effect.promise` takes a function that returns the promise.
Use `Effect.tryPromise`. In `catch` the error is `unknown`: check that it is an `Error` before you read its message.
One function runs an effect now and returns the value.
The same, with a promise.

## 01-basics/effect/02-transform

`Effect.map` changes the value. Use it in `effect.pipe(...)`.
`half` returns an effect, so `map` would give an effect inside an effect. Which function removes one level?
Chain the steps in one `pipe`. The last step returns a string and not an effect: this one is a `map`.
`Effect.tap` runs an effect and keeps the value. Wrap the `push` in `Effect.sync`.
`Effect.as` replaces the value.
`Effect.zip` takes two effects.
`Effect.zipWith` takes two effects and a function for the two values.

## 01-basics/effect/03-gen

`const x = yield* a;` gives the value of a. Do the same for b, then return the sum.
In a generator, a failure is `return yield* Effect.fail(...)`.
A `for` loop with a `yield*` inside. The first failure stops everything for you.
Get the price first with `yield*`, then compare it with a normal `if`.
Loop on the effects and `return` as soon as a value is big enough. After the loop, fail.

## 01-basics/effect/04-errors

Build the error with `new NotFound({ id })`, and give it to `Effect.fail`.
`Effect.catch` handles all the errors. Its function returns an effect.
`Effect.catchTag` takes the tag, then a function that gets the error with its fields.
`Effect.catchTags` takes an object: one function for each tag.
`Effect.mapError` changes the error. Each error has a `_tag` field.
`Effect.orElseSucceed` takes a function that returns the value.
`Effect.match` takes `onSuccess` and `onFailure`. Add `as const` if TypeScript sees a `string`.

## 01-basics/effect/05-option-result

`items[0]` is `undefined` for an empty list. One function of `Option` turns that into none.
`Option.getOrElse` takes a function for the none case.
`Option.map` changes the value only when there is one.
`Option.match` takes `onNone` and `onSome`.
Convert with `Number`, check with `Number.isInteger` and the two limits. Take care: `Number("")` is 0.
`Result.match` takes `onSuccess` and `onFailure`.
One function of `Effect` does exactly this.
`Effect.fromOption` fails with its own error. Change it with `Effect.mapError`.

## 01-basics/effect/06-exit-cause

`Effect.die` takes the defect.
One function turns the typed errors into defects.
`Effect.exit` gives an Exit as the value. Check `Exit.isSuccess`, then look in `exit.cause` with `Cause.hasFails`.
`Effect.catchDefect` is like `Effect.catch`, for defects only.
It is like `Effect.runPromise`, with `Exit` at the end of its name.
For a failure, `Cause.findErrorOption(exit.cause)` gives the typed error. For a success, return `Option.none()`.

## 01-basics/effect/07-all-foreach

`Effect.all` takes an array of effects.
`Effect.all` also takes an object, and returns an object.
`Effect.forEach` takes the list, then the function.
`Effect.forEach` takes a third argument: an object with `concurrency`.
`Effect.all` takes a second argument. Look at `mode`.
`Effect.partition` takes the same arguments as `forEach`.
One function of `Effect` takes a list of effects and returns the first success.

## 01-basics/effect/08-services

Get the service with `yield* Dice`. `dice.roll` is an effect: yield it two times.
Get both services. Roll first, then call `notes.add` with the text.
`Dice.of` takes the object. `roll` is an effect that always succeeds with the value.
Keep a number in a variable. `Effect.sync` runs its function at each roll.
`Effect.provideService` takes the class and the service. You already wrote a function that makes the service.
Use `Effect.provideService` two times. The `add` of the notes pushes into the list, inside `Effect.sync`.

## 01-basics/effect/09-layers

`Layer.succeed` takes the class and the service.
`Layer.effect` takes the class, and an effect that returns the service. Read `Settings` in this effect.
`Layer.provide` gives a layer to another layer.
`Layer.provideMerge` does the same and keeps both.
Write the effect that uses `Database`, then give it the layer with `Effect.provide`.
Read the reference with `yield* Prefix`, like a service.
A reference is given like a service: `Effect.provideService`.

## 01-basics/effect/10-resources

`Effect.ensuring` takes the effect to run at the end. Wrap the `push` in `Effect.sync`.
`Effect.acquireRelease` takes two arguments: an effect that makes the file, and a function from the file to the cleanup effect.
`Effect.scoped` closes the scope at the end of the effect you give it. Open the file inside.
Open both files in the same `Effect.scoped`. The order of the closes comes for free.
`Effect.addFinalizer` takes a function that returns an effect.
`Effect.acquireUseRelease` takes three arguments: acquire, use, release.
`Effect.onExit` gives you the Exit. `Exit.isSuccess` tells the two cases apart.

## 01-basics/effect/11-ref

`Ref.make` takes the first value.
`Ref.update` takes the ref and a function.
One function updates and returns the new value.
One function updates and returns the old value.
One function sets and returns the old value.
`Ref.modify` returns a pair: first what to return, then the new value of the ref.
Make a Ref, update it in an `Effect.forEach` with `concurrency: "unbounded"`, then read it.

## 01-basics/effect/12-fibers

`Effect.forkChild` gives a fiber. `Fiber.join` waits for it.
Fork both effects before you join the first one.
Fork, `Effect.sleep("10 millis")`, then `Fiber.interrupt`.
One function of `Effect` does exactly this with two effects.
The fiber runs `Deferred.await` with a `map`. `Deferred.succeed` takes the deferred and the value.
`Deferred.await` first, then the effect: `Effect.andThen`.

## 01-basics/effect/13-time

`Duration.fromInputUnsafe` turns the input into a Duration. `Duration.toMillis` gives the number.
One function of `Duration` adds two durations.
`Effect.sleep`, then `Effect.as`.
`Effect.delay` takes a duration. `Duration.millis` makes one from a number.
`Effect.timeout` fails with its own error. Change it with `Effect.mapError`.
One function is like `timeout` and gives an Option.
`Effect.timed` gives a pair: the duration, then the value. Keep the duration, in milliseconds.

## 01-basics/effect/14-retry-repeat

`Effect.retry` takes an object. One option is the number of retries.
Add the `schedule` option, with `Schedule.exponential("1 millis")`.
The `while` option gets the error. Keep the retries only for the `Busy` tag.
`Effect.retry`, then `Effect.orElseSucceed`.
`Effect.repeat` takes a schedule: `Schedule.recurs`. Remove the value with `Effect.asVoid`.
`Effect.repeat` takes an object with `schedule` and `until`. The function of `until` gets the value.

## 01-basics/effect/15-schema

`Schema.decodeUnknownSync(User)` returns a function. Call it with the input.
The same shape, with another decode function.
`Schema.decodeUnknownEffect`, then `Effect.mapError`.
`Schema.is` takes a schema: here `Schema.Literals` with the two roles.
`Schema.Array` takes the schema of the items.
Start from `Schema.Int`, then add a rule with `.check(Schema.isBetween(...))`.
`Schema.FiniteFromString` reads a string and gives a number.
The same schema, with `Schema.encodeSync`.

## 01-basics/effect/16-stream

`Stream.fromIterable`, then `Stream.runCollect`.
`Stream.filter`, then `Stream.map`, in one `pipe`.
`Stream.iterate(1, ...)` has no end. `Stream.take` cuts it before you collect.
`Stream.runFold` takes the stream, a function for the first value, and a function to add one number.
`Stream.mapEffect` takes the stream and the function.
`Stream.splitLines` goes in a `pipe`, before `Stream.runCollect`.
