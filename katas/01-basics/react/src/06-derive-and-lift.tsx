// Learn: compute values during render · lift the state up to the parent · reset a component with key
import { type ReactNode, useState } from "react";

// An <input>, and a <ul> with the names that contain the text (upper or lower case).
// Only ONE useState: the filtered list is computed during render.
export function Search({ names }: { names: string[] }): ReactNode {
  throw new Error("TODO");
}

// A controlled component: it has no state. It shows `value` in an <input>
// and calls onChange with the new TEXT (not the event).
export function Field({
  value,
  onChange,
}: {
  value: string;
  onChange: (text: string) => void;
}): ReactNode {
  throw new Error("TODO");
}

// Two <Field /> that always show the same text: the state lives here, in the parent.
export function TwinFields(): ReactNode {
  throw new Error("TODO");
}

// given
export function Draft(): ReactNode {
  const [text, setText] = useState("");
  return <textarea value={text} onChange={(event) => setText(event.target.value)} />;
}

// Shows a <Draft />. When userId changes, the draft must be empty again. One prop is enough.
export function Chat({ userId }: { userId: string }): ReactNode {
  throw new Error("TODO");
}
