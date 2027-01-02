import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { memo } from "react";

import * as k from "#kata/13-memo.tsx";

test("FastItem", () => {
  const onRender = mock.fn();
  const { rerender } = render(<k.FastItem name="a" onRender={onRender} />);
  rerender(<k.FastItem name="a" onRender={onRender} />);
  assert.equal(onRender.mock.callCount(), 1);
  rerender(<k.FastItem name="b" onRender={onRender} />);
  assert.equal(onRender.mock.callCount(), 2);
});
test("SortedNames", async () => {
  const sort = mock.fn((names) => names.toSorted());
  const names = ["b", "a"];
  const { container, rerender } = render(<k.SortedNames names={names} sort={sort} />);
  await userEvent.click(screen.getByRole("button"));
  assert.equal(container.querySelector("p")?.textContent, "a, b");
  assert.equal(sort.mock.callCount(), 1);
  rerender(<k.SortedNames names={["d", "c"]} sort={sort} />);
  assert.equal(container.querySelector("p")?.textContent, "c, d");
});
test("Page", async () => {
  const renders = mock.fn();
  const select = mock.fn();
  const Child = memo(({ onSelect }: { onSelect: (id: string) => void }) => {
    renders();
    return (
      <a href="#1" onClick={() => onSelect("1")}>
        one
      </a>
    );
  });
  render(<k.Page Child={Child} select={select} />);
  await userEvent.click(screen.getByRole("button"));
  assert.equal(renders.mock.callCount(), 1);
  await userEvent.click(screen.getByRole("link"));
  assert.deepEqual(
    select.mock.calls.map((call) => call.arguments),
    [["1"]],
  );
});
