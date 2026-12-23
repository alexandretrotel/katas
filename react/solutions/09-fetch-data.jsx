// Learn: loading, error and data · ignore old answers · AbortController in an effect
import { useEffect, useState } from "react";

// `loadUser(id)` returns a promise of { name }.
// Shows <p>Loading</p>, then <p>(name)</p>, or <p>Error</p> if the promise fails.
// `id` never changes here.
export function User({ id, loadUser }) {
  const [state, setState] = useState({ status: "loading" });
  useEffect(() => {
    loadUser(id).then(
      (user) => setState({ status: "done", user }),
      () => setState({ status: "error" }),
    );
  }, [id, loadUser]);
  if (state.status === "loading") return <p>Loading</p>;
  if (state.status === "error") return <p>Error</p>;
  return <p>{state.user.name}</p>;
}

// Same idea, but now `query` changes fast, and an old answer can arrive AFTER a new one.
// Shows <p>(result)</p>, a string. Ignore the old answers with a variable that the cleanup changes.
export function SearchResult({ query, search }) {
  const [result, setResult] = useState("");
  useEffect(() => {
    let ignore = false;
    search(query).then((text) => {
      if (!ignore) setResult(text);
    });
    return () => {
      ignore = true;
    };
  }, [query, search]);
  return <p>{result}</p>;
}

// Calls load(signal) when it appears, and aborts the signal when it disappears.
// Shows nothing.
export function Preload({ load }) {
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);
  return null;
}
