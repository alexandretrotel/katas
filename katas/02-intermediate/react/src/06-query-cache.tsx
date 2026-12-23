// API: Map · context · useEffect · useReducer to render again
// The idea behind TanStack Query: a cache outside React, shared by all the components.
import { createContext, useContext, useEffect, useReducer } from "react";

type Entry = { promise: Promise<unknown>; data: unknown };
export type Cache = Map<string, Entry>;

// The cache that all the components share.
export const CacheContext = createContext<Cache>(new Map());

// The entry for this key. If there is none, calls load(key) and saves { promise, data: undefined }
// right away, so two components make only one request.
//   when the promise resolves → entry.data = the result
//   when it rejects           → remove the entry, so we can try again later
export function fetchOnce(
  cache: Cache,
  key: string,
  load: (key: string) => Promise<unknown>,
): Entry {
  throw new Error("TODO");
}

// Returns the data for this key, or undefined while it is loading.
// If the data is already in the cache, the FIRST render has it.
// In an effect: fetchOnce, then render again when the promise resolves.
// Do nothing after the component disappears or the key changes.
export function useQuery<T>(key: string, load: (key: string) => Promise<T>): T | undefined {
  throw new Error("TODO");
}
