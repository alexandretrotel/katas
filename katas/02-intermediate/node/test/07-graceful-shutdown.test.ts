import assert from "node:assert/strict";
import { EventEmitter, once } from "node:events";
import http from "node:http";
import type { AddressInfo } from "node:net";
import { test, type TestContext } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/07-graceful-shutdown.ts";

// A server with one request in progress, which takes `ms`.
async function busyServer(t: TestContext, ms: number) {
  const server = http.createServer((req, res) => {
    res.setHeader("connection", "close"); // no keep-alive, so the connection ends with the request
    setTimeout(() => res.end("done"), ms).unref();
  });
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  await once(server.listen(0, "127.0.0.1"), "listening");
  const answer = fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}`).then(
    (res) => res.text(),
    () => "cut",
  );
  await once(server, "request");
  return { server, answer };
}

test("onStop", () => {
  const target = new EventEmitter();
  const seen: string[] = [];
  k.onStop(target, (signal) => seen.push(signal));
  target.emit("SIGINT");
  target.emit("SIGINT");
  target.emit("SIGTERM");
  assert.deepEqual(seen, ["SIGINT"]);
});
test("closeServer: clean", async (t) => {
  const { server, answer } = await busyServer(t, 30);
  assert.equal(await k.closeServer(server, 3000), "clean");
  assert.equal(await answer, "done");
});
test("closeServer: forced", async (t) => {
  const { server, answer } = await busyServer(t, 5000);
  assert.equal(await k.closeServer(server, 30), "forced");
  assert.equal(await answer, "cut");
});
test("runSteps", async () => {
  const log: string[] = [];
  const error = new Error("queue");
  const errors = await k.runSteps([
    async () => {
      await sleep(5);
      log.push("server");
    },
    async () => {
      throw error;
    },
    async () => log.push("database"),
  ]);
  assert.deepEqual(log, ["server", "database"]);
  assert.deepEqual(errors, [error]);
});
