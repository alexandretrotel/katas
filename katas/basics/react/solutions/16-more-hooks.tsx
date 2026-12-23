// API: useId · createPortal · useSyncExternalStore · useDeferredValue
import {
  type ComponentType,
  type ReactNode,
  useDeferredValue,
  useId,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

// <label htmlFor={id}>(label)</label><input id={id} />
// The id must be unique, even with two fields on the same page.
export function Field({ label }: { label: string }): ReactNode {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </>
  );
}

// Shows <div role="dialog">(children)</div> directly in document.body,
// even when Modal is deep in the page.
export function Modal({ children }: { children: ReactNode }): ReactNode {
  return createPortal(<div role="dialog">{children}</div>, document.body);
}

type Store<T> = { subscribe: (listener: () => void) => () => void; get: () => T };

// A store is { subscribe(listener) → unsubscribe, get() → value }, outside React.
// Returns its current value, and renders again each time it changes.
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}

// Shows <SlowList query={...} />, but with a deferred query:
// React renders the urgent things first, and the slow list after.
export function Results({
  query,
  SlowList,
}: {
  query: string;
  SlowList: ComponentType<{ query: string }>;
}): ReactNode {
  const deferredQuery = useDeferredValue(query);
  return <SlowList query={deferredQuery} />;
}
