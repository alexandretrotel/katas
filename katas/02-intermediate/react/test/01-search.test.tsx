import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";

import { act, render, renderHook } from "@testing-library/react";

import * as k from "#kata/01-search.tsx";

beforeEach(() => mock.timers.enable({ apis: ["setInterval", "setTimeout"] }));
afterEach(() => mock.timers.reset());

const wait = (ms: number) => act(async () => mock.timers.tick(ms));
const setup = (search: (query: string, signal: AbortSignal) => Promise<string[]>) =>
  renderHook(({ query }) => k.useSearch(query, search), { initialProps: { query: "" } });

test("useSearch: one request after 300 ms", async () => {
  const search = mock.fn(async (query) => [query]);
  const { result, rerender } = setup(search);
  assert.equal(result.current.status, "idle");
  rerender({ query: "a" });
  assert.equal(result.current.status, "loading");
  await wait(200);
  rerender({ query: "an" });
  await wait(200);
  assert.equal(search.mock.callCount(), 0);
  await wait(100);
  assert.deepEqual(
    search.mock.calls.map((call) => call.arguments[0]),
    ["an"],
  );
  assert.deepEqual(result.current, { status: "done", results: ["an"] });
  rerender({ query: "" });
  assert.deepEqual(result.current, { status: "idle", results: [] });
});
test("useSearch: cancels the old request", async () => {
  const requests: (PromiseWithResolvers<string[]> & { signal: AbortSignal })[] = [];
  const search = (query: string, signal: AbortSignal) => {
    const request = { signal, ...Promise.withResolvers<string[]>() };
    requests.push(request);
    return request.promise;
  };
  const { result, rerender } = setup(search);
  rerender({ query: "a" });
  await wait(300);
  rerender({ query: "an" });
  assert.equal(requests[0]?.signal.aborted, true);
  await wait(300);
  await act(async () => requests[1]?.resolve(["new"]));
  await act(async () => requests[0]?.resolve(["old"]));
  assert.deepEqual(result.current.results, ["new"]);
});
test("Results", () => {
  const html = (status: "idle" | "loading" | "done", results: string[] = []) =>
    render(<k.Results status={status} results={results} />).container.innerHTML;
  assert.equal(html("idle"), "");
  assert.equal(html("loading"), "<p>Loading</p>");
  assert.equal(html("done"), "<p>No results</p>");
  assert.equal(html("done", ["Ann"]), "<ul><li>Ann</li></ul>");
});
