// API: querySelectorAll · createElement · textContent · append · replaceChildren · classList · closest · dataset

// The text of each element that matches the CSS selector, inside `root`.
export function findTexts(root: ParentNode, selector: string): string[] {
  throw new Error("TODO");
}

// → <article class="card"><h2>(title)</h2><p>(text)</p></article>
// Trap: with innerHTML, a text like "<img onerror=...>" runs code. It must stay a text.
export function createCard(title: string, text: string): HTMLElement {
  throw new Error("TODO");
}

// Shows one <li> per item, in place of everything that was in the list.
export function renderList(list: HTMLUListElement, items: string[]): void {
  throw new Error("TODO");
}

// Only `link` has the class "active". The other children of `menu` lose it, but keep their other classes.
export function setActive(menu: Element, link: Element): void {
  throw new Error("TODO");
}

// <li data-id="42"><button><b>Delete</b></button></li>
// From any element inside the row, or the row itself → "42". Outside of a row → undefined
export function rowId(element: Element): string | undefined {
  throw new Error("TODO");
}
