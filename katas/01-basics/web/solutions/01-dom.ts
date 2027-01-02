// API: querySelectorAll · createElement · textContent · append · replaceChildren · classList · closest · dataset

// The text of each element that matches the CSS selector, inside `root`.
export function findTexts(root: ParentNode, selector: string): string[] {
  return [...root.querySelectorAll(selector)].map((element) => element.textContent);
}

// → <article class="card"><h2>(title)</h2><p>(text)</p></article>
// Trap: with innerHTML, a text like "<img onerror=...>" runs code. It must stay a text.
export function createCard(title: string, text: string): HTMLElement {
  const card = document.createElement("article");
  card.className = "card";
  const heading = document.createElement("h2");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  card.append(heading, paragraph);
  return card;
}

// Shows one <li> per item, in place of everything that was in the list.
export function renderList(list: HTMLUListElement, items: string[]): void {
  const lines = items.map((item) => {
    const line = document.createElement("li");
    line.textContent = item;
    return line;
  });
  list.replaceChildren(...lines);
}

// Only `link` has the class "active". The other children of `menu` lose it, but keep their other classes.
export function setActive(menu: Element, link: Element): void {
  for (const child of menu.children) child.classList.toggle("active", child === link);
}

// <li data-id="42"><button><b>Delete</b></button></li>
// From any element inside the row, or the row itself → "42". Outside of a row → undefined
export function rowId(element: Element): string | undefined {
  return element.closest<HTMLElement>("[data-id]")?.dataset.id;
}
