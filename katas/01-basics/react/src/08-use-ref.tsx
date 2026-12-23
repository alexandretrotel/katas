// API: useRef · ref.current · the ref prop
// A ref keeps a value between renders, but changing it does not render again.
import { type ReactNode, type Ref, useRef, useState } from "react";

// An <input> and a <button>Edit</button>. A click on the button puts the focus in the input.
export function EditableName(): ReactNode {
  throw new Error("TODO");
}

// Your own input component. Since React 19, `ref` is a normal prop: pass it to the <input>.
// → <label>(label)<input /></label>
export function LabeledInput({
  label,
  ref,
}: {
  label: string;
  ref?: Ref<HTMLInputElement>;
}): ReactNode {
  throw new Error("TODO");
}

// A <button>Send</button> that calls onSend only on the first click.
// Nothing changes on the screen, so use a ref and not a state.
export function SendOnce({ onSend }: { onSend: () => void }): ReactNode {
  throw new Error("TODO");
}

// <button>Start</button>, <button>Stop</button> and a <p> with the seconds.
// The seconds are on the screen: state. The interval id is not: ref.
export function Stopwatch(): ReactNode {
  throw new Error("TODO");
}
