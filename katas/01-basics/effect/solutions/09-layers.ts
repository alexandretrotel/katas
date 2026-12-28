// API (effect): Layer.succeed · Layer.effect · Layer.provide · Layer.provideMerge · Effect.provide · Context.Reference
import { Context, Effect, Layer } from "effect";

export class Settings extends Context.Service<
  Settings,
  {
    readonly url: string;
  }
>()("katas/Settings") {}

export class Database extends Context.Service<
  Database,
  {
    readonly query: (sql: string) => Effect.Effect<string>;
  }
>()("katas/Database") {}

export const Prefix = Context.Reference<string>("katas/Prefix", { defaultValue: () => "> " });

// A layer that gives Settings with this url.
export function settingsLayer(url: string): Layer.Layer<Settings> {
  return Layer.succeed(Settings, Settings.of({ url }));
}

// A layer that gives Database. It reads the url in Settings.
// query("select 1") returns "db://test: select 1".
export function databaseLayer(): Layer.Layer<Database, never, Settings> {
  return Layer.effect(
    Database,
    Effect.gen(function* () {
      const { url } = yield* Settings;
      return Database.of({ query: (sql) => Effect.succeed(`${url}: ${sql}`) });
    }),
  );
}

// The Database layer with its Settings inside. It gives only Database.
export function appLayer(url: string): Layer.Layer<Database> {
  return databaseLayer().pipe(Layer.provide(settingsLayer(url)));
}

// Same, but it gives both Database and Settings.
export function fullLayer(url: string): Layer.Layer<Database | Settings> {
  return databaseLayer().pipe(Layer.provideMerge(settingsLayer(url)));
}

// Runs one query with `appLayer`.
export function runQuery(sql: string, url: string): Effect.Effect<string> {
  return Effect.gen(function* () {
    const database = yield* Database;
    return yield* database.query(sql);
  }).pipe(Effect.provide(appLayer(url)));
}

// The text with the Prefix before it. Prefix has a default value: no layer is needed.
export function prefixed(text: string): Effect.Effect<string> {
  return Effect.gen(function* () {
    return `${yield* Prefix}${text}`;
  });
}

// Runs the effect with another Prefix.
export function withPrefix<A, E>(effect: Effect.Effect<A, E>, prefix: string): Effect.Effect<A, E> {
  return effect.pipe(Effect.provideService(Prefix, prefix));
}
