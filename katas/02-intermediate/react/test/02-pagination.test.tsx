import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import * as k from "#kata/02-pagination.tsx";

const setup = (items: number[]) =>
  renderHook(({ items }) => k.usePagination(items, 2), { initialProps: { items } });

test("usePagination: next and previous", () => {
  const { result } = setup([1, 2, 3, 4, 5]);
  assert.partialDeepStrictEqual(result.current, { page: 1, pageCount: 3, visible: [1, 2] });
  act(() => result.current.previous());
  assert.equal(result.current.page, 1);
  act(() => result.current.next());
  act(() => result.current.next());
  assert.partialDeepStrictEqual(result.current, { page: 3, visible: [5] });
  act(() => result.current.next());
  assert.equal(result.current.page, 3);
});
test("usePagination: the list becomes shorter", () => {
  const { result, rerender } = setup([1, 2, 3, 4, 5]);
  act(() => result.current.next());
  act(() => result.current.next());
  rerender({ items: [1, 2, 3] });
  assert.partialDeepStrictEqual(result.current, { page: 2, pageCount: 2, visible: [3] });
  rerender({ items: [] });
  assert.partialDeepStrictEqual(result.current, { page: 1, pageCount: 1, visible: [] });
});
test("Pager", async () => {
  const [onNext, onPrevious] = [mock.fn(), mock.fn()];
  const props = { pageCount: 3, onNext, onPrevious };
  const { container, rerender } = render(<k.Pager page={1} {...props} />);
  const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });
  assert.equal(container.querySelector("span")?.textContent, "1/3");
  assert.deepEqual([button("Previous").disabled, button("Next").disabled], [true, false]);
  rerender(<k.Pager page={2} {...props} />);
  await userEvent.click(button("Next"));
  await userEvent.click(button("Previous"));
  assert.deepEqual([onNext.mock.calls.length, onPrevious.mock.calls.length], [1, 1]);
  rerender(<k.Pager page={3} {...props} />);
  assert.deepEqual([button("Previous").disabled, button("Next").disabled], [false, true]);
});
