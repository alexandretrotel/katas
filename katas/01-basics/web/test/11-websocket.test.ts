import assert from "node:assert/strict";
import { after, test } from "node:test";

import * as k from "#kata/11-websocket.ts";

import { startEchoServer } from "./fixtures/echo-server.ts";

const { url, stop: stopServer } = await startEchoServer();
const sockets: WebSocket[] = [];

after(() => {
  for (const socket of sockets) socket.close();
  stopServer();
});

async function open(): Promise<WebSocket> {
  const socket = new WebSocket(url);
  sockets.push(socket);
  await new Promise((resolve) => socket.addEventListener("open", resolve));
  return socket;
}
const echo = (socket: WebSocket, text: string) =>
  new Promise((resolve) => {
    socket.addEventListener("message", resolve, { once: true });
    socket.send(text);
  });

test("connect", async () => {
  const socket = await k.connect(url);
  sockets.push(socket);
  assert.equal(socket.readyState, WebSocket.OPEN);
  await assert.rejects(k.connect("ws://127.0.0.1:1"));
});
test("ask", async () => {
  const socket = await open();
  assert.deepEqual(await k.ask(socket, { id: 1 }), { id: 1 });
  assert.deepEqual(await k.ask(socket, { id: 2 }), { id: 2 });
});
test("onMessage", async () => {
  const socket = await open();
  const texts: string[] = [];
  const stop = k.onMessage(socket, (text) => texts.push(text));
  await echo(socket, "a");
  await echo(socket, "b");
  assert.deepEqual(texts, ["a", "b"]);
  stop();
  await echo(socket, "c");
  assert.equal(texts.length, 2, "the listener is still there");
  assert.equal(socket.readyState, WebSocket.OPEN);
});
test("hangUp", async () => {
  const socket = await open();
  assert.equal(await k.hangUp(socket), 1000);
  assert.equal(socket.readyState, WebSocket.CLOSED);
});
