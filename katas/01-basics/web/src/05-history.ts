// API: location · history.pushState · history.replaceState · history.state · the "popstate" event
// This is how a router changes the page without loading it again.

// Goes to `path` without loading the page. The Back button returns to the old one.
// Saves `state` with the new page.
export function goTo(path: string, state: unknown = null): void {
  throw new Error("TODO");
}

// Writes ?name=value in the address, and keeps the other parameters.
// Does NOT add a page to the history, and keeps the current state.
export function setParam(name: string, value: string): void {
  throw new Error("TODO");
}

// Calls fn(path, state) when the user goes back or forward. Returns a function that stops.
export function onBack(fn: (path: string, state: unknown) => void): () => void {
  throw new Error("TODO");
}

// Does the link stay on this site? "/about" and "http://localhost/about" → true; "https://x.dev" → false
export function isInternal(link: string): boolean {
  throw new Error("TODO");
}
