import assert from "node:assert/strict";
import { once } from "node:events";
import type { ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { test } from "node:test";

import * as k from "#kata/04-router.ts";

test("matchPath", () => {
  assert.deepEqual(k.matchPath("/users", "/users"), {});
  assert.deepEqual(k.matchPath("/users/:id/posts/:post", "/users/42/posts/a%20b"), {
    id: "42",
    post: "a b",
  });
  assert.equal(k.matchPath("/users/:id", "/users"), null);
  assert.equal(k.matchPath("/users/:id", "/teams/42"), null);
});
test("Router", () => {
  const [list, show] = [() => {}, () => {}];
  const router = new k.Router().add("GET", "/users", list).add("GET", "/users/:id", show);
  assert.deepEqual(router.find("GET", "/users"), { handler: list, params: {} });
  assert.deepEqual(router.find("GET", "/users/7"), { handler: show, params: { id: "7" } });
  assert.equal(router.find("POST", "/users"), null);
});
test("createServer", async (t) => {
  const handler = (req: unknown, res: ServerResponse, params: Record<string, string>) =>
    res.end(`user ${params.id}`);
  const router = {
    find: (method: string | undefined, path: string) =>
      method === "GET" && path === "/users/7" ? { handler, params: { id: "7" } } : null,
  };
  const server = k.createServer(router);
  t.after(() => server.close());
  await once(server.listen(0, "127.0.0.1"), "listening");
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  assert.equal(await (await fetch(`${base}/users/7?page=2`)).text(), "user 7");
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
