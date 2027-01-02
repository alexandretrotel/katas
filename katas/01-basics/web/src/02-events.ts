// API: addEventListener · removeEventListener · { once } · event.target · event.preventDefault · new CustomEvent

// Calls fn on each click. Returns a function that removes the listener.
export function onClick(element: HTMLElement, fn: () => void): () => void {
  throw new Error("TODO");
}

// Resolves with the next event of this type, and listens only once.
export function nextEvent(target: EventTarget, type: string): Promise<Event> {
  throw new Error("TODO");
}

// Calls open(href) in place of leaving the page when the user clicks on the link.
export function openInApp(link: HTMLAnchorElement, open: (href: string) => void): void {
  throw new Error("TODO");
}

// One listener on the list, for all its buttons, even the ones added later.
// Calls fn with the text of the button. A click next to the buttons does nothing.
export function onButtonClick(list: HTMLElement, fn: (text: string) => void): void {
  throw new Error("TODO");
}

// Sends an event of your own, with data in event.detail. The parents receive it too.
export function emit(element: Element, type: string, detail: unknown): void {
  throw new Error("TODO");
}
