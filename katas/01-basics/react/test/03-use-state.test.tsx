import assert from "node:assert/strict";
import { test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/03-use-state.tsx";

test("Counter", async () => {
  render(<k.Counter />);
  const button = screen.getByRole("button");
  assert.equal(button.textContent, "0");
  await userEvent.click(button);
  await userEvent.click(button);
  assert.equal(button.textContent, "2");
});
test("PlusThree", async () => {
  render(<k.PlusThree />);
  await userEvent.click(screen.getByRole("button"));
  assert.equal(screen.getByRole("button").textContent, "3");
});
test("Details", async () => {
  render(
    <k.Details>
      <p>secret</p>
    </k.Details>,
  );
  assert.equal(screen.queryAllByText("secret").length, 0);
  await userEvent.click(screen.getByRole("button", { name: "Show" }));
  assert.equal(screen.queryAllByText("secret").length, 1);
  await userEvent.click(screen.getByRole("button", { name: "Hide" }));
  assert.equal(screen.queryAllByText("secret").length, 0);
});
test("LimitedInput", async () => {
  const { container } = render(<k.LimitedInput max={10} />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "hi");
  assert.equal(screen.getByRole<HTMLInputElement>("textbox").value, "hi");
  assert.equal(container.querySelector("p")?.textContent, "2/10");
});
