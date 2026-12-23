// API: <form action={fn}> · useActionState · useFormStatus · useOptimistic · useTransition
import { useActionState, useOptimistic, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";

// A <button>: "Save", or "Saving..." and disabled while the form around it is sending.
export function SubmitButton() {
  throw new Error("TODO");
}

// `subscribe(previousState, formData)` is async and returns a message (a string).
// A <form> with <input name="email">, a <button>, and a <p> with the last message
// (empty at the start). useActionState gives you [state, formAction].
export function Newsletter({ subscribe }) {
  throw new Error("TODO");
}

// A <button> with the number of likes. `sendLike()` is async and returns the new number.
// useTransition: disable the button while it is pending, then save the new number.
export function LikeButton({ initialLikes, sendLike }) {
  throw new Error("TODO");
}

// `likes` comes from the parent, and `sendLike()` is async.
// A <form> with a <button> that shows likes + 1 right away, BEFORE the server answers.
// If sendLike fails, React goes back to `likes` by itself.
export function OptimisticLike({ likes, sendLike }) {
  throw new Error("TODO");
}
