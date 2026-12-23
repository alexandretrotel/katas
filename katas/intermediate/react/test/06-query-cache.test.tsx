import { act, render } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import * as k from "#kata/06-query-cache.tsx";

test("fetchOnce: one request", async () => {
  const cache = new Map();
  const load = vi.fn(async (key) => `data ${key}`);
  const first = k.fetchOnce(cache, "a", load);
  expect(first.data).toBeUndefined();
  expect(k.fetchOnce(cache, "a", load)).toBe(first);
  await first.promise;
  expect(first.data).toBe("data a");
  expect(load.mock.calls).toEqual([["a"]]);
});
test("fetchOnce: forgets an error", async () => {
  const cache = new Map();
  const entry = k.fetchOnce(cache, "a", () => Promise.reject(new Error("down")));
  await entry.promise.catch(() => {});
  expect(cache.has("a")).toBe(false);
});
test("useQuery", async () => {
  const cache = new Map();
  const load = vi.fn(async (key) => `user ${key}`);
  const User = ({ id }: { id: string }) => <p>{k.useQuery(id, load) ?? "loading"}</p>;
  const App = ({ ids }: { ids: string[] }) => (
    <k.CacheContext value={cache}>
      {ids.map((id, i) => (
        <User key={i} id={id} />
      ))}
    </k.CacheContext>
  );
  const { container, rerender } = render(<App ids={["1", "1"]} />);
  const texts = () => [...container.querySelectorAll("p")].map((p) => p.textContent);
  expect(texts()).toEqual(["loading", "loading"]);
  await act(async () => {});
  expect(texts()).toEqual(["user 1", "user 1"]);
  rerender(<App ids={["1", "2", "1"]} />);
  expect(texts(), "the third one reads the cache").toEqual(["user 1", "loading", "user 1"]);
  await act(async () => {});
  expect(texts()).toEqual(["user 1", "user 2", "user 1"]);
  expect(load).toHaveBeenCalledTimes(2);
});
