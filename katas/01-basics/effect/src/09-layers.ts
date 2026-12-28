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
  throw new Error("TODO");
}

// A layer that gives Database. It reads the url in Settings.
// query("select 1") returns "db://test: select 1".
export function databaseLayer(): Layer.Layer<Database, never, Settings> {
  throw new Error("TODO");
}

// The Database layer with its Settings inside. It gives only Database.
export function appLayer(url: string): Layer.Layer<Database> {
  throw new Error("TODO");
}

// Same, but it gives both Database and Settings.
export function fullLayer(url: string): Layer.Layer<Database | Settings> {
  throw new Error("TODO");
}

// Runs one query with `appLayer`.
export function runQuery(sql: string, url: string): Effect.Effect<string> {
  throw new Error("TODO");
}

// The text with the Prefix before it. Prefix has a default value: no layer is needed.
export function prefixed(text: string): Effect.Effect<string> {
  throw new Error("TODO");
}

// Runs the effect with another Prefix.
export function withPrefix<A, E>(effect: Effect.Effect<A, E>, prefix: string): Effect.Effect<A, E> {
  throw new Error("TODO");
}
