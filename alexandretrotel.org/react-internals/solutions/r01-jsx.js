// Article: What React is
// API: Symbol.for · typeof · Array.isArray

export const Fragment = Symbol.for("react.fragment");
const ELEMENT = Symbol.for("react.transitional.element");

// <h1 className="a">Hi</h1> becomes jsx("h1", { className: "a", children: "Hi" }).
// Returns { $$typeof, type, key, props }.
export function jsx(type, props, key = null) {
  return { $$typeof: ELEMENT, type, key, props };
}

// True only for an element. JSON sent by an attacker cannot contain a symbol.
export function isElement(value) {
  return typeof value === "object" && value !== null && value.$$typeof === ELEMENT;
}

// Renders to HTML. Cases to handle, in this order:
//  - null, undefined, true, false → ""
//  - array → each child, joined together
//  - Fragment element → its children
//  - component element (type is a function) → call it with props, render the result
//  - HTML element → <type class="...">children</type> (className is the only attribute)
//  - the rest (text, number) → String(node)
export function render(node) {
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(render).join("");
  if (!isElement(node)) return String(node);
  const { type, props } = node;
  if (type === Fragment) return render(props.children);
  if (typeof type === "function") return render(type(props));
  const attribute = props.className ? ` class="${props.className}"` : "";
  return `<${type}${attribute}>${render(props.children)}</${type}>`;
}
