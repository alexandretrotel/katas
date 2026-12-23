import { act, render, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import * as k from "#kata/01-search.tsx";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const setup = (search: (query: string, signal: AbortSignal) => Promise<string[]>) =>
  renderHook(({ query }) => k.useSearch(query, search), { initialProps: { query: "" } });

test("useSearch: one request after 300 ms", async () => {
  const search = vi.fn(async (query) => [query]);
  const { result, rerender } = setup(search);
  expect(result.current.status).toBe("idle");
  rerender({ query: "a" });
  expect(result.current.status).toBe("loading");
  await wait(200);
  rerender({ query: "an" });
  await wait(200);
  expect(search).not.toHaveBeenCalled();
  await wait(100);
  expect(search.mock.calls.map(([query]) => query)).toEqual(["an"]);
  expect(result.current).toEqual({ status: "done", results: ["an"] });
  rerender({ query: "" });
  expect(result.current).toEqual({ status: "idle", results: [] });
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
  expect(requests[0]?.signal.aborted).toBe(true);
  await wait(300);
  await act(async () => requests[1]?.resolve(["new"]));
  await act(async () => requests[0]?.resolve(["old"]));
  expect(result.current.results).toEqual(["new"]);
});
test("Results", () => {
  const html = (status: "idle" | "loading" | "done", results: string[] = []) =>
    render(<k.Results status={status} results={results} />).container.innerHTML;
  expect(html("idle")).toBe("");
  expect(html("loading")).toBe("<p>Loading</p>");
  expect(html("done")).toBe("<p>No results</p>");
  expect(html("done", ["Ann"])).toBe("<ul><li>Ann</li></ul>");
});
