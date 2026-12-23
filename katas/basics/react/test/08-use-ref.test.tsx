import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test, vi } from "vitest";

import * as k from "#kata/08-use-ref.tsx";

afterEach(() => vi.useRealTimers());

test("EditableName", () => {
  render(<k.EditableName />);
  fireEvent.click(screen.getByRole("button", { name: "Edit" }));
  expect(document.activeElement).toBe(screen.getByRole<HTMLInputElement>("textbox"));
});
test("LabeledInput", () => {
  const ref = createRef<HTMLInputElement>();
  render(<k.LabeledInput label="Name" ref={ref} />);
  expect(ref.current).toBe(screen.getByLabelText("Name"));
});
test("SendOnce", () => {
  const onSend = vi.fn();
  render(<k.SendOnce onSend={onSend} />);
  fireEvent.click(screen.getByRole("button"));
  fireEvent.click(screen.getByRole("button"));
  expect(onSend).toHaveBeenCalledTimes(1);
});
test("Stopwatch", () => {
  vi.useFakeTimers();
  const { container } = render(<k.Stopwatch />);
  const seconds = () => container.querySelector("p")?.textContent;
  fireEvent.click(screen.getByRole("button", { name: "Start" }));
  act(() => vi.advanceTimersByTime(2000));
  expect(seconds()).toBe("2");
  fireEvent.click(screen.getByRole("button", { name: "Stop" }));
  act(() => vi.advanceTimersByTime(5000));
  expect(seconds()).toBe("2");
});
