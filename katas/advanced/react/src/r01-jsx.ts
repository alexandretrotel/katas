// Article: What React is
// API: Symbol.for · typeof · Array.isArray

export type Component = (props: any) => Node;
export type Props = { className?: string; children?: Node; [name: string]: unknown };
export type Element = {
  $$typeof: symbol;
  type: string | symbol | Component;
  key: string | null;
  props: Props;
};
export type Node = Element | string | number | boolean | null | undefined | Node[];

export const Fragment = Symbol.for("react.fragment");
const ELEMENT = Symbol.for("react.transitional.element");

// <h1 className="a">Hi</h1> becomes jsx("h1", { className: "a", children: "Hi" }).
// Returns { $$typeof, type, key, props }.
export function jsx(type: Element["type"], props: Props, key: string | null = null): Element {
  throw new Error("TODO");
}

// True only for an element. JSON sent by an attacker cannot contain a symbol.
export function isElement(value: unknown): value is Element {
  throw new Error("TODO");
}

// Renders to HTML. Cases to handle, in this order:
//  - null, undefined, true, false → ""
//  - array → each child, joined together
//  - Fragment element → its children
//  - component element (type is a function) → call it with props, render the result
//  - HTML element → <type class="...">children</type> (className is the only attribute)
//  - the rest (text, number) → String(node)
export function render(node: Node): string {
  throw new Error("TODO");
}
