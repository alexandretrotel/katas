import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";

import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";

import * as k from "#kata/08-use-ref.tsx";

afterEach(() => mock.timers.reset());

test("EditableName", () => {
  render(<k.EditableName />);
  fireEvent.click(screen.getByRole("button", { name: "Edit" }));
  assert.ok(document.activeElement === screen.getByRole("textbox"), "the input has no focus");
});
test("LabeledInput", () => {
  const ref = createRef<HTMLInputElement>();
  render(<k.LabeledInput label="Name" ref={ref} />);
  assert.ok(ref.current === screen.getByLabelText("Name"), "the ref is not the input");
});
test("SendOnce", () => {
  const onSend = mock.fn();
  render(<k.SendOnce onSend={onSend} />);
  fireEvent.click(screen.getByRole("button"));
  fireEvent.click(screen.getByRole("button"));
  assert.equal(onSend.mock.callCount(), 1);
});
test("Stopwatch", () => {
  mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
  const { container } = render(<k.Stopwatch />);
  const seconds = () => container.querySelector("p")?.textContent;
  fireEvent.click(screen.getByRole("button", { name: "Start" }));
  act(() => mock.timers.tick(2000));
  assert.equal(seconds(), "2");
  fireEvent.click(screen.getByRole("button", { name: "Stop" }));
  act(() => mock.timers.tick(5000));
  assert.equal(seconds(), "2");
});
