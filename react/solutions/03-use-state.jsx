// API: useState · setState(value) · setState((old) => new) · onClick · onChange
import { useState } from "react";

// A <button> that shows the count, from 0. Each click adds 1.
export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// A <button> that adds 3 with THREE calls to setCount. Why does count + 1 not work here?
export function PlusThree() {
  const [count, setCount] = useState(0);
  const addThree = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  };
  return <button onClick={addThree}>{count}</button>;
}

// A <button> with the text "Show" or "Hide". When it is open, `children` appear after it.
export function Details({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"}</button>
      {open && children}
    </>
  );
}

// A controlled <input> (value + onChange) and a <p> with "2/10":
// the number of characters, and `max`.
export function LimitedInput({ max }) {
  const [text, setText] = useState("");
  return (
    <>
      <input value={text} onChange={(event) => setText(event.target.value)} />
      <p>
        {text.length}/{max}
      </p>
    </>
  );
}
