import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import * as k from "#kata/07-toasts.tsx";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const count = () => screen.queryAllByRole("status").length;

test("Toast", () => {
  const onClose = vi.fn();
  const { unmount } = render(<k.Toast text="Saved" ms={1000} onClose={onClose} />);
  expect(screen.getByRole("status").textContent).toContain("Saved");
  wait(999);
  expect(onClose).not.toHaveBeenCalled();
  wait(1);
  expect(onClose).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button"));
  expect(onClose).toHaveBeenCalledTimes(2);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
test("ToastProvider and useToast", () => {
  const renders = vi.fn();
  const Save = () => {
    const toast = k.useToast();
    renders();
    return <button onClick={() => toast("Saved")}>Save</button>;
  };
  const app = <Save />;
  render(<k.ToastProvider>{app}</k.ToastProvider>);
  const save = () => fireEvent.click(screen.getByRole("button", { name: "Save" }));
  save();
  wait(2000);
  save();
  expect(count()).toBe(2);
  wait(1000);
  expect(count(), "the first toast is 3 seconds old").toBe(1);
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(count()).toBe(0);
  expect(renders, "the shared function changes on each render").toHaveBeenCalledTimes(1);
});
