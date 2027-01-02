import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { act, render } from "@testing-library/react";
import { Suspense } from "react";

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
  assert.equal(view.container.innerHTML, "<p>Ann</p>");
});
test("UserCard", async () => {
  const { promise, resolve } = Promise.withResolvers<{ name: string }>();
  let view!: ReturnType<typeof render>;
  await act(async () => (view = render(<k.UserCard userPromise={promise} />)));
  assert.equal(view.container.innerHTML, "<p>Loading</p>");
  await act(async () => resolve({ name: "Ann" }));
  assert.equal(view.container.querySelector("p:last-child")?.textContent, "Ann");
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
  assert.equal(container.innerHTML, "<p>ok</p>");
  unmount();
  const second = render(
    <k.ErrorBoundary fallback={<p>Oops</p>}>
      <Broken />
    </k.ErrorBoundary>,
  );
  assert.equal(second.container.innerHTML, "<p>Oops</p>");
});
test("lazyComponent", async () => {
  const load = mock.fn(async () => ({ default: () => <p>chart</p> }));
  const Chart = k.lazyComponent(load);
  assert.equal(load.mock.callCount(), 0);
  let view!: ReturnType<typeof render>;
  await act(
    async () =>
      (view = render(
        <Suspense>
          <Chart />
        </Suspense>,
      )),
  );
  assert.equal(view.container.innerHTML, "<p>chart</p>");
});
