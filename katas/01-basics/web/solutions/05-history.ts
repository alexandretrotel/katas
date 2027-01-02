// API: location · history.pushState · history.replaceState · history.state · the "popstate" event
// This is how a router changes the page without loading it again.

// Goes to `path` without loading the page. The Back button returns to the old one.
// Saves `state` with the new page.
export function goTo(path: string, state: unknown = null): void {
  history.pushState(state, "", path);
}

// Writes ?name=value in the address, and keeps the other parameters.
// Does NOT add a page to the history, and keeps the current state.
export function setParam(name: string, value: string): void {
  const url = new URL(location.href);
  url.searchParams.set(name, value);
  history.replaceState(history.state, "", url);
}

// Calls fn(path, state) when the user goes back or forward. Returns a function that stops.
export function onBack(fn: (path: string, state: unknown) => void): () => void {
  const listener = (event: PopStateEvent) => fn(location.pathname, event.state);
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}

// Does the link stay on this site? "/about" and "http://localhost/about" → true; "https://x.dev" → false
export function isInternal(link: string): boolean {
  return new URL(link, location.href).origin === location.origin;
}
