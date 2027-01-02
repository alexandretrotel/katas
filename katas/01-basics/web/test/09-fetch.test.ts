import assert from "node:assert/strict";
import { once } from "node:events";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { text } from "node:stream/consumers";
import { after, before, test } from "node:test";

import * as k from "#kata/09-fetch.ts";

const received: unknown[] = [];
const server = http.createServer(async (req, res) => {
  if (req.url === "/user") res.end(`{"name":"Ann"}`);
  else if (req.url === "/big") {
    res.write("a".repeat(1000));
    setTimeout(() => res.end("b".repeat(500)), 20);
  } else if (req.url === "/users") {
    received.push([req.method, req.headers["content-type"], JSON.parse(await text(req))]);
    res.writeHead(201).end();
  } else if (req.url !== "/slow") res.writeHead(404).end("{}");
});
let url = "";

before(async () => {
  await once(server.listen(0, "127.0.0.1"), "listening");
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => {
  server.close();
  server.closeAllConnections();
});

test("getJson", async () => {
  assert.deepEqual(await k.getJson(`${url}/user`), { name: "Ann" });
  await assert.rejects(k.getJson(`${url}/missing`), { message: "HTTP 404" });
});
test("postJson", async () => {
  assert.equal(await k.postJson(`${url}/users`, { name: "Bob" }), 201);
  assert.deepEqual(received, [["POST", "application/json", { name: "Bob" }]]);
});
test("getInTime", async () => {
  assert.equal(await k.getInTime(`${url}/user`, 5000), `{"name":"Ann"}`);
  assert.equal(await k.getInTime(`${url}/slow`, 50), null);
  await assert.rejects(k.getInTime("http://127.0.0.1:1", 5000));
});
test("download", async () => {
  const progress: number[] = [];
  assert.equal(await k.download(`${url}/big`, (bytes) => progress.push(bytes)), 1500);
  assert.deepEqual([progress[0], progress.at(-1)], [1000, 1500]);
});
