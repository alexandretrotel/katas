// API: createPortal · useId · useRef · useEffect · document.activeElement · tabIndex={-1}
// An accessible modal: the keyboard and the screen readers must be able to use it too.
import { type ReactNode, type RefObject, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

// Calls onClose when the user presses Escape (document, "keydown"). Remember the cleanup.
export function useEscape(onClose: () => void): void {
  throw new Error("TODO");
}

// Returns a ref. When the component appears, the element with this ref gets the focus.
// When it disappears, the focus goes back to the element that had it before.
export function useFocusOnOpen(): RefObject<HTMLDivElement | null> {
  throw new Error("TODO");
}

type ModalProps = { title: string; onClose: () => void; children: ReactNode };

// In document.body (portal), with the two hooks:
// <div role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
//   <h2 id={id}>(title)</h2> (children) <button>Close</button>
// </div>
export function Modal({ title, onClose, children }: ModalProps): ReactNode {
  throw new Error("TODO");
}
