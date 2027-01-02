// API: new MutationObserver(fn) · observe (childList, subtree, attributes) · disconnect · mutation.addedNodes
// It tells you when the page changes, even if other code makes the change.

// Calls fn for each ELEMENT added directly in `parent` (not for the texts).
// Returns a function that stops.
export function onAdded(parent: Element, fn: (element: Element) => void): () => void {
  const observer = new MutationObserver((mutations) => {
    for (const { addedNodes } of mutations)
      for (const node of addedNodes) if (node instanceof Element) fn(node);
  });
  observer.observe(parent, { childList: true });
  return () => observer.disconnect();
}

// Calls fn(oldValue, newValue) when this attribute changes, and only this one.
// Returns a function that stops.
export function onAttribute(
  element: Element,
  name: string,
  fn: (oldValue: string | null, newValue: string | null) => void,
): () => void {
  const observer = new MutationObserver((mutations) => {
    for (const { oldValue } of mutations) fn(oldValue, element.getAttribute(name));
  });
  observer.observe(element, { attributeFilter: [name], attributeOldValue: true });
  return () => observer.disconnect();
}

// Resolves with the first element that matches, now or later, anywhere in the page.
export function waitForElement(selector: string): Promise<Element> {
  return new Promise((resolve) => {
    const found = document.querySelector(selector);
    if (found) return resolve(found);
    const observer = new MutationObserver(() => {
      const element = document.querySelector(selector);
      if (!element) return;
      observer.disconnect();
      resolve(element);
    });
    observer.observe(document, { childList: true, subtree: true });
  });
}
