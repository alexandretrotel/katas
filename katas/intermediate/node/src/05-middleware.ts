// Learn: a middleware is (ctx, next) => {...}. It can work before AND after `await next()`.
// This is how Koa, Hono and many other frameworks work.

export type Context = {
  status: number;
  headers: Record<string, string | undefined>;
  body?: unknown;
};
export type Middleware<C> = (ctx: C, next: () => Promise<void>) => Promise<void>;

// Joins middlewares into one function: (ctx) => promise.
// Each one gets `next`, which starts the one after it. The last `next` does nothing.
export function compose<C>(middlewares: Middleware<C>[]): (ctx: C) => Promise<void> {
  throw new Error("TODO");
}

// If something after it throws: ctx.status = 500 and ctx.body = { error: (the message) }.
export async function handleErrors(ctx: Context, next: () => Promise<void>): Promise<void> {
  throw new Error("TODO");
}

// Returns a middleware. If ctx.headers.authorization is "Bearer (token)", continue.
// If not, ctx.status = 401, and the next middlewares do NOT run.
export function requireToken(token: string): Middleware<Context> {
  throw new Error("TODO");
}
