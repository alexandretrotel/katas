import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";

import { act, fireEvent, render } from "@testing-library/react";

import * as k from "#kata/07-use-effect.tsx";

afterEach(() => mock.timers.reset());

test("PageTitle", () => {
  const { rerender } = render(<k.PageTitle title="Home" />);
  assert.equal(document.title, "Home");
  rerender(<k.PageTitle title="Blog" />);
  assert.equal(document.title, "Blog");
});
test("Timer", () => {
  mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
  const start = mock.method(globalThis, "setInterval");
  const stop = mock.method(globalThis, "clearInterval");
  const { container, unmount } = render(<k.Timer />);
  assert.equal(container.innerHTML, "<p>0</p>");
  act(() => mock.timers.tick(3000));
  assert.equal(container.innerHTML, "<p>3</p>");
  unmount();
  const stopped = stop.mock.calls.map((call) => call.arguments[0]);
  assert.ok(stopped.includes(start.mock.calls.at(-1)?.result), "the interval still runs");
});
test("EscapeListener", () => {
  const onEscape = mock.fn();
  const { unmount } = render(<k.EscapeListener onEscape={onEscape} />);
  fireEvent.keyDown(window, { key: "a" });
  assert.equal(onEscape.mock.callCount(), 0);
  fireEvent.keyDown(window, { key: "Escape" });
  assert.equal(onEscape.mock.callCount(), 1);
  unmount();
  fireEvent.keyDown(window, { key: "Escape" });
  assert.equal(onEscape.mock.callCount(), 1, "the listener is still there");
});
test("ChatRoom", () => {
  const log: string[] = [];
  const connect = (room: string) => {
    log.push(`+${room}`);
    return () => log.push(`-${room}`);
  };
  const { rerender, unmount } = render(<k.ChatRoom roomId="a" connect={connect} />);
  rerender(<k.ChatRoom roomId="a" connect={connect} />);
  rerender(<k.ChatRoom roomId="b" connect={connect} />);
  unmount();
  assert.deepEqual(log, ["+a", "-a", "+b", "-b"]);
});
