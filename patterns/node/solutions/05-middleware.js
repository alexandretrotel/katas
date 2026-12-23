// Learn: a middleware is (ctx, next) => {...}. It can work before AND after `await next()`.
// This is how Koa, Hono and many other frameworks work.

// Joins middlewares into one function: (ctx) => promise.
// Each one gets `next`, which starts the one after it. The last `next` does nothing.
export function compose(middlewares) {
  return async (ctx) => {
    const run = async (index) => {
      await middlewares[index]?.(ctx, () => run(index + 1));
    };
    await run(0);
  };
}

// If something after it throws: ctx.status = 500 and ctx.body = { error: (the message) }.
export async function handleErrors(ctx, next) {
  try {
    await next();
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
}

// Returns a middleware. If ctx.headers.authorization is "Bearer (token)", continue.
// If not, ctx.status = 401, and the next middlewares do NOT run.
export function requireToken(token) {
  return async (ctx, next) => {
    if (ctx.headers.authorization !== `Bearer ${token}`) {
      ctx.status = 401;
      return;
    }
    await next();
  };
}
