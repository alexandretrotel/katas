import { act, render, renderHook, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import * as k from "#kata/16-more-hooks.tsx";

test("Field", () => {
  render(
    <>
      <k.Field label="Name" />
      <k.Field label="City" />
    </>,
  );
  expect(screen.getByLabelText("Name")).not.toBe(screen.getByLabelText("City"));
});
test("Modal", () => {
  const { container } = render(
    <main>
      <k.Modal>Hi</k.Modal>
    </main>,
  );
  expect(screen.getByRole("dialog").textContent).toBe("Hi");
  expect(screen.getByRole("dialog").parentElement).toBe(document.body);
  expect(container.innerHTML).toBe("<main></main>");
});
test("useStore", () => {
  let value = 1;
  const listeners = new Set<() => void>();
  const store = {
    get: () => value,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
  const { result, unmount } = renderHook(() => k.useStore(store));
  expect(result.current).toBe(1);
  act(() => {
    value = 2;
    listeners.forEach((listener) => listener());
  });
  expect(result.current).toBe(2);
  unmount();
  expect(listeners.size).toBe(0);
});
test("Results", () => {
  const seen: string[] = [];
  const SlowList = ({ query }: { query: string }) => {
    seen.push(query);
    return <p>{query}</p>;
  };
  const { container, rerender } = render(<k.Results query="a" SlowList={SlowList} />);
  rerender(<k.Results query="ab" SlowList={SlowList} />);
  expect(seen, "first the old value, then the new one").toEqual(["a", "a", "ab"]);
  expect(container.innerHTML).toBe("<p>ab</p>");
});
