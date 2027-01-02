import { afterEach } from "node:test";

import { JSDOM } from "jsdom";

const FROM_JSDOM = [
  "CustomEvent",
  "Event",
  "EventTarget",
  "FormData",
  "localStorage",
  "navigator",
  "sessionStorage",
];

const { window } = new JSDOM("<!doctype html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});

for (const name of Object.getOwnPropertyNames(window)) {
  if (name in globalThis && !FROM_JSDOM.includes(name)) continue;
  const value: unknown = Reflect.get(window, name);
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}

Object.assign(globalThis, { afterEach, IS_REACT_ACT_ENVIRONMENT: true });
