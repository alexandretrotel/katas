import assert from "node:assert/strict";
import { once } from "node:events";
import net from "node:net";
import { test } from "node:test";

import * as k from "#kata/17-net.ts";

test("createEchoServer", async (t) => {
  const server = k.createEchoServer();
  t.after(() => server.close());
  await once(server.listen(0, "127.0.0.1"), "listening");
  const socket = net.connect((server.address() as net.AddressInfo).port, "127.0.0.1");
  socket.write("ping");
  const [data] = await once(socket, "data");
  socket.end();
  assert.equal(data.toString(), "ping");
});
test("send", async (t) => {
  const server = net.createServer({ allowHalfOpen: true }, async (socket) => {
    let text = "";
    for await (const chunk of socket.setEncoding("utf8").iterator({ destroyOnReturn: false }))
      text += chunk;
    socket.end(`got ${text}`);
  });
  t.after(() => server.close());
  await once(server.listen(0, "127.0.0.1"), "listening");
  assert.equal(await k.send((server.address() as net.AddressInfo).port, "hello"), "got hello");
});
