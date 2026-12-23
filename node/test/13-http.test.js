import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { Readable } from "node:stream";
import * as k from "#kata/13-http.js";

test("readJson", async () =>
  assert.deepEqual(await k.readJson(Readable.from([Buffer.from('{"a"'), Buffer.from(":1}")])), { a: 1 }));
test("sendJson", () => {
  const calls = {};
  const res = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; return this; },
    writeHead(status, headers = {}) {
      this.statusCode = status;
      for (const [name, value] of Object.entries(headers)) this.setHeader(name, value);
      return this;
    },
    end(body) { calls.body = body; },
  };
  k.sendJson(res, 201, { a: 1 });
  assert.equal(res.statusCode, 201);
  assert.match(res.headers["content-type"], /^application\/json/);
  assert.equal(calls.body, '{"a":1}');
});
test("createApp", async (t) => {
  const server = k.createApp();
  t.after(() => server.close());
  await once(server.listen(0, "127.0.0.1"), "listening");
  const base = `http://127.0.0.1:${server.address().port}`;

  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true });

  const echo = await fetch(`${base}/echo`, { method: "POST", body: '{"hello":"é"}' });
  assert.equal(echo.status, 201);
  assert.deepEqual(await echo.json(), { hello: "é" });

  const missing = await fetch(`${base}/nope`);
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: "not found" });
});
