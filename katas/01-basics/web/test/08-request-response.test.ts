import assert from "node:assert/strict";
import { test } from "node:test";

import * as k from "#kata/08-request-response.ts";

test("jsonRequest", async () => {
  const request = k.jsonRequest("https://x.dev/users", { name: "Ann" });
  assert.deepEqual([request.method, request.url], ["POST", "https://x.dev/users"]);
  assert.equal(request.headers.get("content-type"), "application/json");
  assert.deepEqual(await request.json(), { name: "Ann" });
});
test("readToken", () => {
  const read = (authorization: string) => k.readToken(new Headers({ authorization }));
  assert.equal(read("Bearer abc"), "abc");
  assert.equal(read("Basic abc"), null);
  assert.equal(k.readToken(new Headers()), null);
});
test("jsonResponse", async () => {
  const response = k.jsonResponse({ error: "no" }, 404);
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("content-type"), "application/json");
  assert.deepEqual(await response.json(), { error: "no" });
});
test("readBody", async () => {
  const headers = { "content-type": "application/json; charset=utf-8" };
  assert.deepEqual(await k.readBody(new Response("[1]", { headers })), [1]);
  assert.equal(await k.readBody(new Response("[1]")), "[1]");
});
test("withHeader", async () => {
  const first = new Response("hi", { status: 201, statusText: "New", headers: { a: "1" } });
  const second = k.withHeader(first, "b", "2");
  assert.deepEqual([second.status, second.statusText], [201, "New"]);
  assert.deepEqual([second.headers.get("a"), second.headers.get("b")], ["1", "2"]);
  assert.equal(first.headers.get("b"), null, "the first response changed");
  assert.equal(await second.text(), "hi");
});
