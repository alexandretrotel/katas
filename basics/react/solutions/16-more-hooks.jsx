// API: useId · createPortal · useSyncExternalStore · useDeferredValue
import { useDeferredValue, useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

// <label htmlFor={id}>(label)</label><input id={id} />
// The id must be unique, even with two fields on the same page.
export function Field({ label }) {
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
export function Modal({ children }) {
  return createPortal(<div role="dialog">{children}</div>, document.body);
}

// A store is { subscribe(listener) → unsubscribe, get() → value }, outside React.
// Returns its current value, and renders again each time it changes.
export function useStore(store) {
  return useSyncExternalStore(store.subscribe, store.get);
}

// Shows <SlowList query={...} />, but with a deferred query:
// React renders the urgent things first, and the slow list after.
export function Results({ query, SlowList }) {
  const deferredQuery = useDeferredValue(query);
  return <SlowList query={deferredQuery} />;
}
