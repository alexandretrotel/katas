// API: memo · useMemo · useCallback
// They all do the same thing: keep the old result while nothing has changed.
import { memo, useCallback, useMemo, useState } from "react";

// given
export function SlowItem({ name, onRender }) {
  onRender(name);
  return <li>{name}</li>;
}

// SlowItem, but it renders again only when its props change.
export const FastItem = memo(SlowItem);

// given
function useRenderAgain() {
  const [, setCount] = useState(0);
  return () => setCount((c) => c + 1);
}

// A <button> that renders this component again, and a <p> with sort(names) joined with ", ".
// Call sort only when `names` changes, not on each click.
export function SortedNames({ names, sort }) {
  const renderAgain = useRenderAgain();
  const sorted = useMemo(() => sort(names), [names, sort]);
  return (
    <>
      <button onClick={renderAgain}>Again</button>
      <p>{sorted.join(", ")}</p>
    </>
  );
}

// A <button> that renders this component again, and <Child onSelect={...} />.
// Child uses memo: onSelect must be the SAME function on each render.
// onSelect(id) calls select(id).
export function Page({ Child, select }) {
  const renderAgain = useRenderAgain();
  const onSelect = useCallback((id) => select(id), [select]);
  return (
    <>
      <button onClick={renderAgain}>Again</button>
      <Child onSelect={onSelect} />
    </>
  );
}
