import assert from "node:assert/strict";
import { test } from "node:test";

import { act, render, renderHook, screen } from "@testing-library/react";

import * as k from "#kata/16-more-hooks.tsx";

test("Field", () => {
  render(
    <>
      <k.Field label="Name" />
      <k.Field label="City" />
    </>,
  );
  assert.notEqual(screen.getByLabelText("Name"), screen.getByLabelText("City"));
});
test("Modal", () => {
  const { container } = render(
    <main>
      <k.Modal>Hi</k.Modal>
    </main>,
  );
  assert.equal(screen.getByRole("dialog").textContent, "Hi");
  assert.ok(screen.getByRole("dialog").parentElement === document.body, "it is not in the body");
  assert.equal(container.innerHTML, "<main></main>");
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
  assert.equal(result.current, 1);
  act(() => {
    value = 2;
    listeners.forEach((listener) => listener());
  });
  assert.equal(result.current, 2);
  unmount();
  assert.equal(listeners.size, 0);
});
test("Results", () => {
  const seen: string[] = [];
  const SlowList = ({ query }: { query: string }) => {
    seen.push(query);
    return <p>{query}</p>;
  };
  const { container, rerender } = render(<k.Results query="a" SlowList={SlowList} />);
  rerender(<k.Results query="ab" SlowList={SlowList} />);
  assert.deepEqual(seen, ["a", "a", "ab"], "first the old value, then the new one");
  assert.equal(container.innerHTML, "<p>ab</p>");
});
