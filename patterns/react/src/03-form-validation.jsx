// Learn: errors are computed from the values, not saved in the state · aria-invalid · role="alert"
import { useState } from "react";

// Returns an object with one message per bad field, or {} if everything is right.
//   email without "@"             → { email: "This is not an email" }
//   password with less than 8     → { password: "Use 8 characters or more" }
export function validate({ email, password }) {
  throw new Error("TODO");
}

// <label>(label)<input name={name} value onChange aria-invalid /></label>
// and <p role="alert">(error)</p>, only if there is an error.
// aria-invalid is true or false. onChange receives the event.
export function Field({ label, name, value, onChange, error }) {
  throw new Error("TODO");
}

// A <form> with two Field ("Email" / email, "Password" / password) and a <button>Sign up</button>.
// Show no error before the first submit. After it, the errors change while the user types.
// With no errors, a submit calls onSignup({ email, password }).
export function SignupForm({ onSignup }) {
  throw new Error("TODO");
}
