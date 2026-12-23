// API: useRef · ref.current · the ref prop
// A ref keeps a value between renders, but changing it does not render again.
import { useRef, useState } from "react";

// An <input> and a <button>Edit</button>. A click on the button puts the focus in the input.
export function EditableName() {
  throw new Error("TODO");
}

// Your own input component. Since React 19, `ref` is a normal prop: pass it to the <input>.
// → <label>(label)<input /></label>
export function LabeledInput({ label, ref }) {
  throw new Error("TODO");
}

// A <button>Send</button> that calls onSend only on the first click.
// Nothing changes on the screen, so use a ref and not a state.
export function SendOnce({ onSend }) {
  throw new Error("TODO");
}

// <button>Start</button>, <button>Stop</button> and a <p> with the seconds.
// The seconds are on the screen: state. The interval id is not: ref.
export function Stopwatch() {
  throw new Error("TODO");
}
