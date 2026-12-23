// API: onSubmit · event.preventDefault() · new FormData(form) · event.key · event.stopPropagation() · checked
import { useState } from "react";

// A <form> with <input name="email"> and a <button>. On submit: do not reload the page,
// then call onLogin with the email. No state needed: read it with FormData.
export function LoginForm({ onLogin }) {
  throw new Error("TODO");
}

// An <input>. When the user presses Escape, it becomes empty.
export function ClearableInput() {
  throw new Error("TODO");
}

// A checkbox, and a <button>Continue</button> that is disabled until the box is checked.
export function Terms() {
  throw new Error("TODO");
}

// A <div onClick={onOpen}> with a <button>Delete</button> inside.
// A click on the button calls onDelete, but NOT onOpen.
export function Row({ onOpen, onDelete }) {
  throw new Error("TODO");
}
