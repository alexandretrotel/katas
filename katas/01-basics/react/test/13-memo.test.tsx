import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { memo } from "react";
import { expect, test, vi } from "vitest";

import * as k from "#kata/13-memo.tsx";

test("FastItem", () => {
  const onRender = vi.fn();
  const { rerender } = render(<k.FastItem name="a" onRender={onRender} />);
  rerender(<k.FastItem name="a" onRender={onRender} />);
  expect(onRender).toHaveBeenCalledTimes(1);
  rerender(<k.FastItem name="b" onRender={onRender} />);
  expect(onRender).toHaveBeenCalledTimes(2);
});
test("SortedNames", async () => {
  const sort = vi.fn((names) => names.toSorted());
  const names = ["b", "a"];
  const { container, rerender } = render(<k.SortedNames names={names} sort={sort} />);
  await userEvent.click(screen.getByRole("button"));
  expect(container.querySelector("p")?.textContent).toBe("a, b");
  expect(sort).toHaveBeenCalledTimes(1);
  rerender(<k.SortedNames names={["d", "c"]} sort={sort} />);
  expect(container.querySelector("p")?.textContent).toBe("c, d");
});
test("Page", async () => {
  const renders = vi.fn();
  const select = vi.fn();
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
  expect(renders).toHaveBeenCalledTimes(1);
  await userEvent.click(screen.getByRole("link"));
  expect(select).toHaveBeenCalledWith("1");
});
