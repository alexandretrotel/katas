// API: customElements (define, get) · connectedCallback · disconnectedCallback · observedAttributes · attributeChangedCallback
// You create your own HTML tags, and the browser calls these methods for you.

// <user-badge name="Ann"></user-badge> shows the text "Hello, Ann!".
export class UserBadge extends HTMLElement {
  // The browser only calls attributeChangedCallback for these attributes.
  static observedAttributes: string[] = ["name"];

  // Called for the first value of the attribute, then each time it changes.
  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    throw new Error("TODO");
  }
}

// Calls `tick` on itself every second, but only while it is in the page.
export class LiveClock extends HTMLElement {
  seconds = 0;
  timer: ReturnType<typeof setInterval> | undefined;

  // given
  tick(): void {
    this.textContent = String(++this.seconds);
  }

  // Called when the element enters the page.
  connectedCallback(): void {
    throw new Error("TODO");
  }

  // Called when the element leaves the page.
  disconnectedCallback(): void {
    throw new Error("TODO");
  }
}

// Gives the tag `name` to the class. Does nothing if the tag already exists
// (a second `define` with the same name throws an error).
export function defineOnce(name: string, element: CustomElementConstructor): void {
  throw new Error("TODO");
}
