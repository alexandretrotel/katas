// API: addEventListener · removeEventListener · { once } · event.target · event.preventDefault · new CustomEvent

// Calls fn on each click. Returns a function that removes the listener.
export function onClick(element: HTMLElement, fn: () => void): () => void {
  element.addEventListener("click", fn);
  return () => element.removeEventListener("click", fn);
}

// Resolves with the next event of this type, and listens only once.
export function nextEvent(target: EventTarget, type: string): Promise<Event> {
  return new Promise((resolve) => target.addEventListener(type, resolve, { once: true }));
}

// Calls open(href) in place of leaving the page when the user clicks on the link.
export function openInApp(link: HTMLAnchorElement, open: (href: string) => void): void {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    open(link.href);
  });
}

// One listener on the list, for all its buttons, even the ones added later.
// Calls fn with the text of the button. A click next to the buttons does nothing.
export function onButtonClick(list: HTMLElement, fn: (text: string) => void): void {
  list.addEventListener("click", (event) => {
    const button = (event.target as Element).closest("button");
    if (button) fn(button.textContent);
  });
}

// Sends an event of your own, with data in event.detail. The parents receive it too.
export function emit(element: Element, type: string, detail: unknown): void {
  element.dispatchEvent(new CustomEvent(type, { detail, bubbles: true }));
}
