import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import * as k from "#kata/05-compound-tabs.tsx";

const Demo = () => (
  <k.Tabs defaultValue="a">
    <nav>
      <k.Tab value="a">First</k.Tab>
      <k.Tab value="b">Second</k.Tab>
    </nav>
    <k.Panel value="a">one</k.Panel>
    <k.Panel value="b">two</k.Panel>
  </k.Tabs>
);

test("Tabs and useTabs", async () => {
  const Show = () => {
    const { selected, select } = k.useTabs();
    return <button onClick={() => select("z")}>{selected}</button>;
  };
  render(
    <k.Tabs defaultValue="a">
      <Show />
    </k.Tabs>,
  );
  await userEvent.click(screen.getByRole("button", { name: "a" }));
  expect(screen.getByRole("button").textContent).toBe("z");
});
test("useTabs outside of Tabs", () => {
  const Lost = () => k.useTabs().selected;
  expect(() => render(<Lost />)).toThrow("Use this inside <Tabs>");
});
test("Tab", async () => {
  render(<Demo />);
  const selected = () => screen.getAllByRole("tab").map((tab) => tab.getAttribute("aria-selected"));
  expect(selected()).toEqual(["true", "false"]);
  await userEvent.click(screen.getByRole("tab", { name: "Second" }));
  expect(selected()).toEqual(["false", "true"]);
});
test("Panel", async () => {
  render(<Demo />);
  expect(screen.getByRole("tabpanel").textContent).toBe("one");
  await userEvent.click(screen.getByRole("tab", { name: "Second" }));
  expect(screen.getByRole("tabpanel").textContent).toBe("two");
});
