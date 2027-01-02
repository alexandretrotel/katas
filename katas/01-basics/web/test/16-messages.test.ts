import assert from "node:assert/strict";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import * as k from "#kata/16-messages.ts";

const nextMessage = (target: MessagePort | BroadcastChannel) =>
  new Promise((resolve) => (target.onmessage = (event: MessageEvent) => resolve(event.data)));

test("copy", () => {
  const user = { born: new Date(0), tags: new Set(["a"]), address: { city: "Lyon" } };
  const result = k.copy(user);
  assert.deepEqual(result, user);
  assert.notEqual(result.address, user.address, "it is the same object");
});
test("answer", async (t) => {
  const { port1, port2 } = new MessageChannel();
  t.after(() => port1.close());
  k.answer(port2, (message) => `${message}!`);
  for (const text of ["a", "b"]) {
    const reply = nextMessage(port1);
    port1.postMessage(text);
    assert.equal(await reply, `${text}!`);
  }
});
test("ask", async (t) => {
  const { port1, port2 } = new MessageChannel();
  t.after(() => port1.close());
  port2.onmessage = ({ data }) => port2.postMessage(data * 2);
  assert.equal(await k.ask(port1, 2), 4);
  assert.equal(await k.ask(port1, 5), 10);
});
test("subscribe", async (t) => {
  const messages: unknown[] = [];
  const stop = k.subscribe("news", (message) => messages.push(message));
  const tab = new BroadcastChannel("news");
  t.after(() => tab.close());
  tab.postMessage({ id: 1 });
  await sleep(20);
  assert.deepEqual(messages, [{ id: 1 }]);
  stop();
  tab.postMessage({ id: 2 });
  await sleep(20);
  assert.equal(messages.length, 1, "it still listens");
});
test("publish", async (t) => {
  const tab = new BroadcastChannel("logout");
  t.after(() => tab.close());
  const message = nextMessage(tab);
  k.publish("logout", { user: 1 });
  assert.deepEqual(await message, { user: 1 });
});
