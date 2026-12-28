// API (effect): Data.TaggedError · Effect.catch · Effect.catchTag · Effect.catchTags · Effect.mapError · Effect.orElseSucceed · Effect.match
import { Data, Effect } from "effect";

export class NotFound extends Data.TaggedError("NotFound")<{ readonly id: number }> {}
export class Forbidden extends Data.TaggedError("Forbidden")<{ readonly user: string }> {}

const USERS: Record<number, string> = { 1: "ada", 2: "root" };

// The name of the user. An unknown id fails with NotFound, and "root" fails with Forbidden.
export function findUser(id: number): Effect.Effect<string, NotFound | Forbidden> {
  const user = USERS[id];
  if (user === undefined) {
    return Effect.fail(new NotFound({ id }));
  }
  return user === "root" ? Effect.fail(new Forbidden({ user })) : Effect.succeed(user);
}

// Any error becomes the value "guest".
export function orGuest(
  effect: Effect.Effect<string, NotFound | Forbidden>,
): Effect.Effect<string> {
  return effect.pipe(Effect.catch(() => Effect.succeed("guest")));
}

// Only NotFound becomes a value: "user 3". Forbidden stays an error.
export function recoverNotFound(
  effect: Effect.Effect<string, NotFound | Forbidden>,
): Effect.Effect<string, Forbidden> {
  return effect.pipe(Effect.catchTag("NotFound", (error) => Effect.succeed(`user ${error.id}`)));
}

// NotFound becomes "missing 3", and Forbidden becomes "denied root".
export function describe(
  effect: Effect.Effect<string, NotFound | Forbidden>,
): Effect.Effect<string> {
  return effect.pipe(
    Effect.catchTags({
      NotFound: (error) => Effect.succeed(`missing ${error.id}`),
      Forbidden: (error) => Effect.succeed(`denied ${error.user}`),
    }),
  );
}

// The error becomes its tag: "NotFound" or "Forbidden".
export function tagOnly<A>(
  effect: Effect.Effect<A, NotFound | Forbidden>,
): Effect.Effect<A, string> {
  return effect.pipe(Effect.mapError((error) => error._tag));
}

// The value of the effect, or 0 when it fails.
export function orZero<E>(effect: Effect.Effect<number, E>): Effect.Effect<number> {
  return effect.pipe(Effect.orElseSucceed(() => 0));
}

// "ok" when the effect succeeds, "error" when it fails.
export function status<A, E>(effect: Effect.Effect<A, E>): Effect.Effect<"ok" | "error"> {
  return effect.pipe(
    Effect.match({
      onSuccess: () => "ok" as const,
      onFailure: () => "error" as const,
    }),
  );
}
