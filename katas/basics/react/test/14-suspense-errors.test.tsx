import { act, render } from "@testing-library/react";
import { Suspense } from "react";
import { expect, test, vi } from "vitest";

import * as k from "#kata/14-suspense-errors.tsx";

test("UserName", async () => {
  const promise = Promise.resolve({ name: "Ann" });
  let view!: ReturnType<typeof render>;
  await act(
    async () =>
      (view = render(
        <Suspense>
          <k.UserName userPromise={promise} />
        </Suspense>,
      )),
  );
  expect(view.container.innerHTML).toBe("<p>Ann</p>");
});
test("UserCard", async () => {
  const { promise, resolve } = Promise.withResolvers<{ name: string }>();
  let view!: ReturnType<typeof render>;
  await act(async () => (view = render(<k.UserCard userPromise={promise} />)));
  expect(view.container.innerHTML).toBe("<p>Loading</p>");
  await act(async () => resolve({ name: "Ann" }));
  expect(view.container.querySelector("p:last-child")?.textContent).toBe("Ann");
});
test("ErrorBoundary", () => {
  const Broken = () => {
    throw new Error("broken on purpose");
  };
  const { container, unmount } = render(
    <k.ErrorBoundary fallback={<p>Oops</p>}>
      <p>ok</p>
    </k.ErrorBoundary>,
  );
  expect(container.innerHTML).toBe("<p>ok</p>");
  unmount();
  const second = render(
    <k.ErrorBoundary fallback={<p>Oops</p>}>
      <Broken />
    </k.ErrorBoundary>,
  );
  expect(second.container.innerHTML).toBe("<p>Oops</p>");
});
test("lazyComponent", async () => {
  const load = vi.fn(async () => ({ default: () => <p>chart</p> }));
  const Chart = k.lazyComponent(load);
  expect(load).not.toHaveBeenCalled();
  let view!: ReturnType<typeof render>;
  await act(
    async () =>
      (view = render(
        <Suspense>
          <Chart />
        </Suspense>,
      )),
  );
  expect(view.container.innerHTML).toBe("<p>chart</p>");
});
