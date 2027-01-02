import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";

import "../../../../setup/dom.ts";
import * as k from "#kata/06-mutation-observer.ts";

beforeEach(() => (document.body.innerHTML = "<div></div>"));

const box = () => document.querySelector("div")!;

test("onAdded", async () => {
  const added: string[] = [];
  const stop = k.onAdded(box(), (element) => added.push(element.id));
  box().append("text", Object.assign(document.createElement("p"), { id: "a" }));
  box().insertAdjacentHTML("beforeend", `<p id="b"><i id="deep"></i></p>`);
  await sleep(0);
  assert.deepEqual(added, ["a", "b"]);
  stop();
  box().insertAdjacentHTML("beforeend", `<p id="c"></p>`);
  await sleep(0);
  assert.equal(added.length, 2, "the observer still runs");
});
test("onAttribute", async () => {
  const changes: unknown[] = [];
  const stop = k.onAttribute(box(), "title", (...values) => changes.push(values));
  box().title = "a";
  box().id = "x";
  await sleep(0);
  box().title = "b";
  await sleep(0);
  box().removeAttribute("title");
  await sleep(0);
  assert.deepEqual(changes, [
    [null, "a"],
    ["a", "b"],
    ["b", null],
  ]);
  stop();
  box().title = "c";
  await sleep(0);
  assert.equal(changes.length, 3, "the observer still runs");
});
test("waitForElement", async () => {
  assert.ok((await k.waitForElement("div")) === box(), "the element is already there");
  const promise = k.waitForElement(".late");
  box().innerHTML = "<p></p>";
  await sleep(0);
  box().firstElementChild!.innerHTML = `<b class="late">hi</b>`;
  assert.equal((await promise).textContent, "hi");
});
