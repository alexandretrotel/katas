import assert from "node:assert/strict";
import { mock, test } from "node:test";

import "../../../../setup/dom.ts";
import * as k from "#kata/07-custom-elements.ts";

function run(action: () => void): void {
  const errors: unknown[] = [];
  const listener = (event: ErrorEvent) => {
    event.preventDefault();
    errors.push(event.error);
  };
  window.addEventListener("error", listener);
  action();
  window.removeEventListener("error", listener);
  if (errors.length > 0) throw errors[0];
}

test("UserBadge", () => {
  customElements.define("user-badge", k.UserBadge);
  run(() => (document.body.innerHTML = `<user-badge name="Ann"></user-badge>`));
  const badge = document.querySelector("user-badge")!;
  assert.equal(badge.textContent, "Hello, Ann!");
  run(() => badge.setAttribute("name", "Bob"));
  assert.equal(badge.textContent, "Hello, Bob!");
});
test("LiveClock", () => {
  mock.timers.enable({ apis: ["setInterval"] });
  customElements.define("live-clock", k.LiveClock);
  const clock = document.createElement("live-clock");
  mock.timers.tick(2000);
  assert.equal(clock.textContent, "", "it is not in the page yet");
  run(() => document.body.append(clock));
  mock.timers.tick(3000);
  assert.equal(clock.textContent, "3");
  run(() => clock.remove());
  mock.timers.tick(3000);
  assert.equal(clock.textContent, "3", "the interval still runs");
  mock.timers.reset();
});
test("defineOnce", () => {
  const First = class extends HTMLElement {};
  k.defineOnce("my-tag", First);
  k.defineOnce("my-tag", class extends HTMLElement {});
  assert.equal(customElements.get("my-tag"), First);
});
