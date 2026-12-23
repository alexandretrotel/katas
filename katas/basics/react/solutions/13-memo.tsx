// API: memo · useMemo · useCallback
// They all do the same thing: keep the old result while nothing has changed.
import { type ComponentType, memo, type ReactNode, useCallback, useMemo, useState } from "react";

// given
export function SlowItem({
  name,
  onRender,
}: {
  name: string;
  onRender: (name: string) => void;
}): ReactNode {
  onRender(name);
  return <li>{name}</li>;
}

// SlowItem, but it renders again only when its props change.
export const FastItem = memo(SlowItem);

// given
function useRenderAgain(): () => void {
  const [, setCount] = useState(0);
  return () => setCount((c) => c + 1);
}

// A <button> that renders this component again, and a <p> with sort(names) joined with ", ".
// Call sort only when `names` changes, not on each click.
export function SortedNames({
  names,
  sort,
}: {
  names: string[];
  sort: (names: string[]) => string[];
}): ReactNode {
  const renderAgain = useRenderAgain();
  const sorted = useMemo(() => sort(names), [names, sort]);
  return (
    <>
      <button onClick={renderAgain}>Again</button>
      <p>{sorted.join(", ")}</p>
    </>
  );
}

type PageProps = {
  Child: ComponentType<{ onSelect: (id: string) => void }>;
  select: (id: string) => void;
};

// A <button> that renders this component again, and <Child onSelect={...} />.
// Child uses memo: onSelect must be the SAME function on each render.
// onSelect(id) calls select(id).
export function Page({ Child, select }: PageProps): ReactNode {
  const renderAgain = useRenderAgain();
  const onSelect = useCallback((id: string) => select(id), [select]);
  return (
    <>
      <button onClick={renderAgain}>Again</button>
      <Child onSelect={onSelect} />
    </>
  );
}
