import assert from "node:assert/strict";
import { test } from "node:test";

import { act, render } from "@testing-library/react";

import * as k from "#kata/09-fetch-data.tsx";

test("User: loading, then the name", async () => {
  const { promise, resolve } = Promise.withResolvers<{ name: string }>();
  const loadUser = () => promise;
  const { container } = render(<k.User id={1} loadUser={loadUser} />);
  assert.equal(container.innerHTML, "<p>Loading</p>");
  await act(async () => resolve({ name: "Ann" }));
  assert.equal(container.innerHTML, "<p>Ann</p>");
});
test("User: error", async () => {
  const loadUser = () => Promise.reject(new Error("404"));
  const { container } = render(<k.User id={1} loadUser={loadUser} />);
  await act(async () => {});
  assert.equal(container.innerHTML, "<p>Error</p>");
});
test("SearchResult", async () => {
  const requests: Record<string, PromiseWithResolvers<string>> = {};
  const search = (query: string) => (requests[query] = Promise.withResolvers<string>()).promise;
  const { container, rerender } = render(<k.SearchResult query="a" search={search} />);
  rerender(<k.SearchResult query="ab" search={search} />);
  await act(async () => requests.ab?.resolve("result for ab"));
  await act(async () => requests.a?.resolve("result for a"));
  assert.equal(container.innerHTML, "<p>result for ab</p>");
});
test("Preload", () => {
  let signal: AbortSignal | undefined;
  const load = (s: AbortSignal) => void (signal = s);
  const { unmount } = render(<k.Preload load={load} />);
  assert.equal((signal as AbortSignal | undefined)?.aborted, false);
  unmount();
  assert.equal((signal as AbortSignal | undefined)?.aborted, true);
});
