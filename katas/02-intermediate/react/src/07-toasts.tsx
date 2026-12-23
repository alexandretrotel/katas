// API: context · useRef for the next id · setTimeout · useCallback · role="status"
// Any component can show a message: const toast = useToast(); toast("Saved!");
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type ToastData = { id: number; text: string };
const ToastContext = createContext<(text: string) => void>(() => {});

// Returns the function from the context: toast(text).
export function useToast(): (text: string) => void {
  throw new Error("TODO");
}

// <div role="status">(text) <button>Close</button></div>
// Calls onClose after `ms`, or when the user clicks on the button. Clears the timer in the cleanup.
export function Toast({
  text,
  ms,
  onClose,
}: {
  text: string;
  ms: number;
  onClose: () => void;
}): ReactNode {
  throw new Error("TODO");
}

// given: gives each Toast the same onClose on every render, so its timer does not start again.
function ToastItem({
  toast,
  remove,
}: {
  toast: ToastData;
  remove: (id: number) => void;
}): ReactNode {
  const onClose = useCallback(() => remove(toast.id), [remove, toast.id]);
  return <Toast text={toast.text} ms={3000} onClose={onClose} />;
}

// Keeps a list of { id, text }, and shares a function that adds one.
// Shows children, then one <ToastItem key toast remove /> per toast.
// The same text twice makes two toasts: use a ref to count the ids.
// The shared function and `remove` must stay the same on every render.
export function ToastProvider({ children }: { children: ReactNode }): ReactNode {
  throw new Error("TODO");
}
