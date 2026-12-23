// API: memo · useMemo · useCallback
// They all do the same thing: keep the old result while nothing has changed.
import { memo, useCallback, useMemo, useState } from "react";

// given
export function SlowItem({ name, onRender }) {
  onRender(name);
  return <li>{name}</li>;
}

// SlowItem, but it renders again only when its props change.
export const FastItem = SlowItem; // TODO

// given
function useRenderAgain() {
  const [, setCount] = useState(0);
  return () => setCount((c) => c + 1);
}

// A <button> that renders this component again, and a <p> with sort(names) joined with ", ".
// Call sort only when `names` changes, not on each click.
export function SortedNames({ names, sort }) {
  throw new Error("TODO");
}

// A <button> that renders this component again, and <Child onSelect={...} />.
// Child uses memo: onSelect must be the SAME function on each render.
// onSelect(id) calls select(id).
export function Page({ Child, select }) {
  throw new Error("TODO");
}
