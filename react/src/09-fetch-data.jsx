// Learn: loading, error and data · ignore old answers · AbortController in an effect
import { useEffect, useState } from "react";

// `loadUser(id)` returns a promise of { name }.
// Shows <p>Loading</p>, then <p>(name)</p>, or <p>Error</p> if the promise fails.
// `id` never changes here.
export function User({ id, loadUser }) {
  throw new Error("TODO");
}

// Same idea, but now `query` changes fast, and an old answer can arrive AFTER a new one.
// Shows <p>(result)</p>, a string. Ignore the old answers with a variable that the cleanup changes.
export function SearchResult({ query, search }) {
  throw new Error("TODO");
}

// Calls load(signal) when it appears, and aborts the signal when it disappears.
// Shows nothing.
export function Preload({ load }) {
  throw new Error("TODO");
}
