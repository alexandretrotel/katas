import { Hono } from "hono";
import { csrf } from "hono/csrf";

import { isPassed } from "../../cli/reporters/print.ts";
import type { RunResult } from "../shared.ts";

type Env = { DB: D1Database; RUNNER_URL: string };

const USER = "local";
const MAX_CODE = 100_000;
const NO_RUNNER = "The runner does not answer. Is its container started?";
const IDS = new Set(KATAS.map(({ id }) => id));

const save = (db: D1Database, kata: string, code: string) =>
  db
    .prepare(
      `INSERT INTO answers (user_id, kata_id, code) VALUES (?, ?, ?)
       ON CONFLICT DO UPDATE SET code = excluded.code, updated_at = CURRENT_TIMESTAMP`,
    )
    .bind(USER, kata, code)
    .run();

const app = new Hono<{ Bindings: Env }>().basePath("/api");

app.use(csrf());

app.use("/:route{answers|run|format}/:id{.+}", async (c, next) => {
  if (!IDS.has(c.req.param("id"))) return c.json({ error: "No such kata" }, 404);
  return next();
});

app.get("/progress", async (c) => {
  const { results } = await c.env.DB.prepare(
    "SELECT DISTINCT kata_id FROM completions WHERE user_id = ?",
  )
    .bind(USER)
    .all<{ kata_id: string }>();
  return c.json(results.map((row) => row.kata_id));
});

app.get("/answers/:id{.+}", async (c) => {
  const code = await c.env.DB.prepare("SELECT code FROM answers WHERE user_id = ? AND kata_id = ?")
    .bind(USER, c.req.param("id"))
    .first<string>("code");
  return c.json({ code });
});

app.put("/answers/:id{.+}", async (c) => {
  const code = await c.req.text();
  if (code.length > MAX_CODE) return c.json({ error: "This answer is too long" }, 413);
  await save(c.env.DB, c.req.param("id"), code);
  return c.body(null, 204);
});

app.delete("/answers/:id{.+}", async (c) => {
  await c.env.DB.prepare("DELETE FROM answers WHERE user_id = ? AND kata_id = ?")
    .bind(USER, c.req.param("id"))
    .run();
  return c.body(null, 204);
});

app.post("/format/:id{.+}", async (c) => {
  const code = await c.req.text();
  if (code.length > MAX_CODE) return c.json({ error: "This answer is too long" }, 413);
  try {
    return await fetch(`${c.env.RUNNER_URL}/format/${c.req.param("id")}`, {
      method: "POST",
      body: code,
    });
  } catch {
    return c.json({ error: NO_RUNNER }, 502);
  }
});

app.post("/run/:id{.+}", async (c) => {
  const id = c.req.param("id");
  const code = await c.req.text();
  if (code.length > MAX_CODE) return c.json({ error: "This answer is too long" }, 413);

  let result: RunResult;
  try {
    const response = await fetch(`${c.env.RUNNER_URL}/run/${id}`, { method: "POST", body: code });
    result = await response.json();
  } catch {
    return c.json({ error: NO_RUNNER }, 502);
  }
  if (result.tests?.every(isPassed)) {
    await c.env.DB.prepare("INSERT INTO completions (user_id, kata_id) VALUES (?, ?)")
      .bind(USER, id)
      .run();
  }
  return c.json(result);
});

app.get("/lsp/:language{typescript|rust}", (c) => {
  if (c.req.header("upgrade") !== "websocket") return c.json({ error: "Not a WebSocket" }, 426);
  if (c.req.header("origin") !== new URL(c.req.url).origin)
    return c.json({ error: "Wrong origin" }, 403);
  return fetch(`${c.env.RUNNER_URL}/lsp/${c.req.param("language")}`, {
    headers: { upgrade: "websocket" },
  });
});

export default app;
