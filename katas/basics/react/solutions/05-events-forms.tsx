// API: onSubmit · event.preventDefault() · new FormData(form) · event.key · event.stopPropagation() · checked
import { type MouseEvent, type ReactNode, type SubmitEvent, useState } from "react";

// A <form> with <input name="email"> and a <button>. On submit: do not reload the page,
// then call onLogin with the email. No state needed: read it with FormData.
export function LoginForm({ onLogin }: { onLogin: (email: string) => void }): ReactNode {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onLogin(String(new FormData(event.currentTarget).get("email")));
  }
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" />
      <button>Log in</button>
    </form>
  );
}

// An <input>. When the user presses Escape, it becomes empty.
export function ClearableInput(): ReactNode {
  const [text, setText] = useState("");
  return (
    <input
      value={text}
      onChange={(event) => setText(event.target.value)}
      onKeyDown={(event) => event.key === "Escape" && setText("")}
    />
  );
}

// A checkbox, and a <button>Continue</button> that is disabled until the box is checked.
export function Terms(): ReactNode {
  const [accepted, setAccepted] = useState(false);
  return (
    <>
      <input
        type="checkbox"
        checked={accepted}
        onChange={(event) => setAccepted(event.target.checked)}
      />
      <button disabled={!accepted}>Continue</button>
    </>
  );
}

// A <div onClick={onOpen}> with a <button>Delete</button> inside.
// A click on the button calls onDelete, but NOT onOpen.
export function Row({ onOpen, onDelete }: { onOpen: () => void; onDelete: () => void }): ReactNode {
  function handleDelete(event: MouseEvent) {
    event.stopPropagation();
    onDelete();
  }
  return (
    <div onClick={onOpen}>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
