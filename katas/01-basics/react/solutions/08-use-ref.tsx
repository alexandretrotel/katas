// API: useRef · ref.current · the ref prop
// A ref keeps a value between renders, but changing it does not render again.
import { type ReactNode, type Ref, useRef, useState } from "react";

// An <input> and a <button>Edit</button>. A click on the button puts the focus in the input.
export function EditableName(): ReactNode {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Edit</button>
    </>
  );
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
  return (
    <label>
      {label}
      <input ref={ref} />
    </label>
  );
}

// A <button>Send</button> that calls onSend only on the first click.
// Nothing changes on the screen, so use a ref and not a state.
export function SendOnce({ onSend }: { onSend: () => void }): ReactNode {
  const sent = useRef(false);
  function handleClick() {
    if (sent.current) return;
    sent.current = true;
    onSend();
  }
  return <button onClick={handleClick}>Send</button>;
}

// <button>Start</button>, <button>Stop</button> and a <p> with the seconds.
// The seconds are on the screen: state. The interval id is not: ref.
export function Stopwatch(): ReactNode {
  const [seconds, setSeconds] = useState(0);
  const interval = useRef<ReturnType<typeof setInterval>>(undefined);
  function start() {
    clearInterval(interval.current);
    interval.current = setInterval(() => setSeconds((s) => s + 1), 1000);
  }
  return (
    <>
      <button onClick={start}>Start</button>
      <button onClick={() => clearInterval(interval.current)}>Stop</button>
      <p>{seconds}</p>
    </>
  );
}
