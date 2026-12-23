// API: useEffect with a cleanup · setTimeout · AbortController · one state object { status, results }
import { type ReactNode, useEffect, useState } from "react";

type SearchFn = (query: string, signal: AbortSignal) => Promise<string[]>;
type State = { status: "idle" | "loading" | "done"; results: string[] };

// `search(query, signal)` returns a promise of names. It rejects if the signal aborts.
// The hook returns { status, results }:
//   empty query              → "idle", and no request
//   a new query              → "loading", then wait 300 ms without a change, then call search
//   the answer               → "done", with the results
// When the query changes, cancel the timer AND the request.
export function useSearch(query: string, search: SearchFn): State {
  throw new Error("TODO");
}

// Shows the state of a search:
//   "idle" → nothing · "loading" → <p>Loading</p> · "done" → a <ul>, or <p>No results</p>
export function Results({ status, results }: State): ReactNode {
  throw new Error("TODO");
}

// given
export function Search({ search }: { search: SearchFn }): ReactNode {
  const [query, setQuery] = useState("");
  const state = useSearch(query, search);
  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <Results {...state} />
    </>
  );
}
