import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import * as k from "#kata/07-use-effect.tsx";

afterEach(() => vi.useRealTimers());

test("PageTitle", () => {
  const { rerender } = render(<k.PageTitle title="Home" />);
  expect(document.title).toBe("Home");
  rerender(<k.PageTitle title="Blog" />);
  expect(document.title).toBe("Blog");
});
test("Timer", () => {
  vi.useFakeTimers();
  const { container, unmount } = render(<k.Timer />);
  expect(container.innerHTML).toBe("<p>0</p>");
  act(() => vi.advanceTimersByTime(3000));
  expect(container.innerHTML).toBe("<p>3</p>");
  unmount();
  expect(vi.getTimerCount(), "the interval still runs").toBe(0);
});
test("EscapeListener", () => {
  const onEscape = vi.fn();
  const { unmount } = render(<k.EscapeListener onEscape={onEscape} />);
  fireEvent.keyDown(window, { key: "a" });
  expect(onEscape).not.toHaveBeenCalled();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(onEscape).toHaveBeenCalledTimes(1);
  unmount();
  fireEvent.keyDown(window, { key: "Escape" });
  expect(onEscape, "the listener is still there").toHaveBeenCalledTimes(1);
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
  expect(log).toEqual(["+a", "-a", "+b", "-b"]);
});
