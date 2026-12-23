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
  const [state, setState] = useState<State>({ status: "idle", results: [] });
  useEffect(() => {
    if (query === "") {
      setState({ status: "idle", results: [] });
      return;
    }
    setState({ status: "loading", results: [] });
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const results = await search(query, controller.signal);
        if (!controller.signal.aborted) setState({ status: "done", results });
      } catch (error) {
        if (!controller.signal.aborted) throw error;
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, search]);
  return state;
}

// Shows the state of a search:
//   "idle" → nothing · "loading" → <p>Loading</p> · "done" → a <ul>, or <p>No results</p>
export function Results({ status, results }: State): ReactNode {
  if (status === "idle") return null;
  if (status === "loading") return <p>Loading</p>;
  if (results.length === 0) return <p>No results</p>;
  return (
    <ul>
      {results.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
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
