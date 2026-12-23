import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import * as k from "#kata/06-derive-and-lift.tsx";

test("Search", async () => {
  render(<k.Search names={["Ann", "Bob", "Hanna"]} />);
  const names = () => screen.queryAllByRole("listitem").map((li) => li.textContent);
  expect(names()).toEqual(["Ann", "Bob", "Hanna"]);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "an");
  expect(names()).toEqual(["Ann", "Hanna"]);
});
test("Field", async () => {
  const onChange = vi.fn();
  render(<k.Field value="a" onChange={onChange} />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "b");
  expect(onChange).toHaveBeenCalledWith("ab");
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("a");
});
test("TwinFields", async () => {
  render(<k.TwinFields />);
  const [first, second] = screen.getAllByRole<HTMLInputElement>("textbox");
  await userEvent.type(first!, "hi");
  await userEvent.type(second!, "!");
  expect([first?.value, second?.value]).toEqual(["hi!", "hi!"]);
});
test("Chat", async () => {
  const { rerender } = render(<k.Chat userId="1" />);
  await userEvent.type(screen.getByRole<HTMLInputElement>("textbox"), "hello");
  rerender(<k.Chat userId="1" />);
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("hello");
  rerender(<k.Chat userId="2" />);
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("");
});
