import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/06-derive-and-lift.tsx";

test("Search", async () => {
  render(<k.Search names={["Ann", "Bob", "Hanna"]} />);
  const names = () => screen.queryAllByRole("listitem").map((li) => li.textContent);
  assert.deepEqual(names(), ["Ann", "Bob", "Hanna"]);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "an");
  assert.deepEqual(names(), ["Ann", "Hanna"]);
});
test("Field", async () => {
  const onChange = mock.fn();
  render(<k.Field value="a" onChange={onChange} />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "b");
  assert.deepEqual(
    onChange.mock.calls.map((call) => call.arguments),
    [["ab"]],
  );
  assert.equal(screen.getByRole<HTMLInputElement>("textbox").value, "a");
});
test("TwinFields", async () => {
  render(<k.TwinFields />);
  const [first, second] = screen.getAllByRole<HTMLInputElement>("textbox");
  await userEvent.type(first!, "hi");
  await userEvent.type(second!, "!");
  assert.deepEqual([first?.value, second?.value], ["hi!", "hi!"]);
});
test("Chat", async () => {
  const { rerender } = render(<k.Chat userId="1" />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "hello");
  rerender(<k.Chat userId="1" />);
  assert.equal(screen.getByRole<HTMLInputElement>("textbox").value, "hello");
  rerender(<k.Chat userId="2" />);
  assert.equal(screen.getByRole<HTMLInputElement>("textbox").value, "");
});
