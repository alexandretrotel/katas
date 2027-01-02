import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { act, render } from "@testing-library/react";

import * as k from "#kata/06-query-cache.tsx";

test("fetchOnce: one request", async () => {
  const cache = new Map();
  const load = mock.fn(async (key) => `data ${key}`);
  const first = k.fetchOnce(cache, "a", load);
  assert.equal(first.data, undefined);
  assert.equal(k.fetchOnce(cache, "a", load), first);
  await first.promise;
  assert.equal(first.data, "data a");
  assert.deepEqual(
    load.mock.calls.map((call) => call.arguments),
    [["a"]],
  );
});
test("fetchOnce: forgets an error", async () => {
  const cache = new Map();
  const entry = k.fetchOnce(cache, "a", () => Promise.reject(new Error("down")));
  await entry.promise.catch(() => {});
  assert.equal(cache.has("a"), false);
});
test("useQuery", async () => {
  const cache = new Map();
  const load = mock.fn(async (key) => `user ${key}`);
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
  assert.deepEqual(texts(), ["loading", "loading"]);
  await act(async () => {});
  assert.deepEqual(texts(), ["user 1", "user 1"]);
  rerender(<App ids={["1", "2", "1"]} />);
  assert.deepEqual(texts(), ["user 1", "loading", "user 1"], "the third one reads the cache");
  await act(async () => {});
  assert.deepEqual(texts(), ["user 1", "user 2", "user 1"]);
  assert.equal(load.mock.callCount(), 2);
});
