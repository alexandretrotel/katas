import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";

import { act, fireEvent, render, screen } from "@testing-library/react";

import * as k from "#kata/07-toasts.tsx";

beforeEach(() => mock.timers.enable({ apis: ["setInterval", "setTimeout"] }));
afterEach(() => mock.timers.reset());

const wait = (ms: number) => act(() => mock.timers.tick(ms));
const count = () => screen.queryAllByRole("status").length;

test("Toast", () => {
  const onClose = mock.fn();
  const { unmount } = render(<k.Toast text="Saved" ms={1000} onClose={onClose} />);
  assert.match(screen.getByRole("status").textContent, /Saved/);
  wait(999);
  assert.equal(onClose.mock.callCount(), 0);
  wait(1);
  assert.equal(onClose.mock.callCount(), 1);
  fireEvent.click(screen.getByRole("button"));
  assert.equal(onClose.mock.callCount(), 2);
  unmount();
  const second = render(<k.Toast text="Saved" ms={1000} onClose={onClose} />);
  second.unmount();
  wait(1000);
  assert.equal(onClose.mock.callCount(), 2, "the timer still runs");
});
test("ToastProvider and useToast", () => {
  const renders = mock.fn();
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
  assert.equal(count(), 2);
  wait(1000);
  assert.equal(count(), 1, "the first toast is 3 seconds old");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  assert.equal(count(), 0);
  assert.equal(renders.mock.callCount(), 1, "the shared function changes on each render");
});
