// Learn: compute values during render · lift the state up to the parent · reset a component with key
import { type ReactNode, useState } from "react";

// An <input>, and a <ul> with the names that contain the text (upper or lower case).
// Only ONE useState: the filtered list is computed during render.
export function Search({ names }: { names: string[] }): ReactNode {
  const [query, setQuery] = useState("");
  const results = names.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <input value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul>
        {results.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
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
  return <input value={value} onChange={(event) => onChange(event.target.value)} />;
}

// Two <Field /> that always show the same text: the state lives here, in the parent.
export function TwinFields(): ReactNode {
  const [text, setText] = useState("");
  return (
    <>
      <Field value={text} onChange={setText} />
      <Field value={text} onChange={setText} />
    </>
  );
}

// given
export function Draft(): ReactNode {
  const [text, setText] = useState("");
  return <textarea value={text} onChange={(event) => setText(event.target.value)} />;
}

// Shows a <Draft />. When userId changes, the draft must be empty again. One prop is enough.
export function Chat({ userId }: { userId: string }): ReactNode {
  return <Draft key={userId} />;
}
