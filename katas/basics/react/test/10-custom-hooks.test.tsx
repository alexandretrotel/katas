import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import * as k from "#kata/10-custom-hooks.tsx";

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

test("useToggle", () => {
  const { result } = renderHook(() => k.useToggle(false));
  act(() => result.current[1]());
  expect(result.current[0]).toBe(true);
  act(() => result.current[1]());
  expect(result.current[0]).toBe(false);
});
test("useLocalStorage", () => {
  const first = renderHook(() => k.useLocalStorage("theme", { dark: false }));
  expect(first.result.current[0]).toEqual({ dark: false });
  act(() => first.result.current[1]({ dark: true }));
  expect(JSON.parse(localStorage.getItem("theme") ?? "")).toEqual({ dark: true });
  first.unmount();
  const second = renderHook(() => k.useLocalStorage("theme", { dark: false }));
  expect(second.result.current[0]).toEqual({ dark: true });
});
test("useDebounce", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(({ text }) => k.useDebounce(text, 300), {
    initialProps: { text: "a" },
  });
  expect(result.current).toBe("a");
  rerender({ text: "ab" });
  act(() => vi.advanceTimersByTime(200));
  rerender({ text: "abc" });
  act(() => vi.advanceTimersByTime(200));
  expect(result.current).toBe("a");
  act(() => vi.advanceTimersByTime(100));
  expect(result.current).toBe("abc");
});
