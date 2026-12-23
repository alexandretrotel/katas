import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import * as k from "#kata/02-pagination.tsx";

const setup = (items: number[]) =>
  renderHook(({ items }) => k.usePagination(items, 2), { initialProps: { items } });

test("usePagination: next and previous", () => {
  const { result } = setup([1, 2, 3, 4, 5]);
  expect(result.current).toMatchObject({ page: 1, pageCount: 3, visible: [1, 2] });
  act(() => result.current.previous());
  expect(result.current.page).toBe(1);
  act(() => result.current.next());
  act(() => result.current.next());
  expect(result.current).toMatchObject({ page: 3, visible: [5] });
  act(() => result.current.next());
  expect(result.current.page).toBe(3);
});
test("usePagination: the list becomes shorter", () => {
  const { result, rerender } = setup([1, 2, 3, 4, 5]);
  act(() => result.current.next());
  act(() => result.current.next());
  rerender({ items: [1, 2, 3] });
  expect(result.current).toMatchObject({ page: 2, pageCount: 2, visible: [3] });
  rerender({ items: [] });
  expect(result.current).toMatchObject({ page: 1, pageCount: 1, visible: [] });
});
test("Pager", async () => {
  const [onNext, onPrevious] = [vi.fn(), vi.fn()];
  const props = { pageCount: 3, onNext, onPrevious };
  const { container, rerender } = render(<k.Pager page={1} {...props} />);
  const button = (name: string) => screen.getByRole<HTMLButtonElement>("button", { name });
  expect(container.querySelector("span")?.textContent).toBe("1/3");
  expect([button("Previous").disabled, button("Next").disabled]).toEqual([true, false]);
  rerender(<k.Pager page={2} {...props} />);
  await userEvent.click(button("Next"));
  await userEvent.click(button("Previous"));
  expect([onNext.mock.calls.length, onPrevious.mock.calls.length]).toEqual([1, 1]);
  rerender(<k.Pager page={3} {...props} />);
  expect([button("Previous").disabled, button("Next").disabled]).toEqual([false, true]);
});
