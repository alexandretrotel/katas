import assert from "node:assert/strict";
import { test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/02-events.ts";

const page = (html: string) => {
  document.body.innerHTML = html;
  return document.body.firstElementChild as HTMLElement;
};

test("onClick", () => {
  const button = page("<button></button>");
  let clicks = 0;
  const stop = k.onClick(button, () => clicks++);
  button.click();
  button.click();
  assert.equal(clicks, 2);
  stop();
  button.click();
  assert.equal(clicks, 2, "the listener is still there");
});
test("nextEvent", async () => {
  const target = new EventTarget();
  const promise = k.nextEvent(target, "ready");
  const event = new Event("ready");
  target.dispatchEvent(new Event("other"));
  target.dispatchEvent(event);
  assert.ok((await promise) === event, "it is not the right event");
});
test("openInApp", () => {
  const link = page(`<a href="/about">About</a>`) as HTMLAnchorElement;
  const opened: string[] = [];
  k.openInApp(link, (href) => opened.push(href));
  const event = new MouseEvent("click", { bubbles: true, cancelable: true });
  link.dispatchEvent(event);
  assert.deepEqual(opened, ["http://localhost/about"]);
  assert.equal(event.defaultPrevented, true, "the browser would leave the page");
});
test("onButtonClick", () => {
  const list = page("<ul><li><button><b>one</b></button> text</li></ul>");
  const texts: string[] = [];
  k.onButtonClick(list, (text) => texts.push(text));
  list.insertAdjacentHTML("beforeend", "<li><button>two</button></li>");
  list.querySelector("b")!.click();
  list.querySelector("li")!.click();
  list.querySelector<HTMLElement>("li:last-child button")!.click();
  assert.deepEqual(texts, ["one", "two"]);
});
test("emit", () => {
  const parent = page("<div><p></p></div>");
  const received: unknown[] = [];
  parent.addEventListener("saved", (event) => received.push((event as CustomEvent).detail));
  k.emit(parent.firstElementChild!, "saved", { id: 1 });
  assert.deepEqual(received, [{ id: 1 }]);
});
