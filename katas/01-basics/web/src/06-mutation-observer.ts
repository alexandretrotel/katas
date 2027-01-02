// API: new MutationObserver(fn) · observe (childList, subtree, attributes) · disconnect · mutation.addedNodes
// It tells you when the page changes, even if other code makes the change.

// Calls fn for each ELEMENT added directly in `parent` (not for the texts).
// Returns a function that stops.
export function onAdded(parent: Element, fn: (element: Element) => void): () => void {
  throw new Error("TODO");
}

// Calls fn(oldValue, newValue) when this attribute changes, and only this one.
// Returns a function that stops.
export function onAttribute(
  element: Element,
  name: string,
  fn: (oldValue: string | null, newValue: string | null) => void,
): () => void {
  throw new Error("TODO");
}

// Resolves with the first element that matches, now or later, anywhere in the page.
export function waitForElement(selector: string): Promise<Element> {
  throw new Error("TODO");
}
