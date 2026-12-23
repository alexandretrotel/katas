// Learn: errors are computed from the values, not saved in the state · aria-invalid · role="alert"
import { useState } from "react";

// Returns an object with one message per bad field, or {} if everything is right.
//   email without "@"             → { email: "This is not an email" }
//   password with less than 8     → { password: "Use 8 characters or more" }
export function validate({ email, password }) {
  const errors = {};
  if (!email.includes("@")) errors.email = "This is not an email";
  if (password.length < 8) errors.password = "Use 8 characters or more";
  return errors;
}

// <label>(label)<input name={name} value onChange aria-invalid /></label>
// and <p role="alert">(error)</p>, only if there is an error.
// aria-invalid is true or false. onChange receives the event.
export function Field({ label, name, value, onChange, error }) {
  return (
    <>
      <label>
        {label}
        <input name={name} value={value} onChange={onChange} aria-invalid={Boolean(error)} />
      </label>
      {error && <p role="alert">{error}</p>}
    </>
  );
}

// A <form> with two Field ("Email" / email, "Password" / password) and a <button>Sign up</button>.
// Show no error before the first submit. After it, the errors change while the user types.
// With no errors, a submit calls onSignup({ email, password }).
export function SignupForm({ onSignup }) {
  const [values, setValues] = useState({ email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const errors = validate(values);
  const shown = submitted ? errors : {};
  const handleChange = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) onSignup(values);
  }
  return (
    <form onSubmit={handleSubmit}>
      <Field label="Email" name="email" value={values.email} onChange={handleChange} error={shown.email} />
      <Field label="Password" name="password" value={values.password} onChange={handleChange} error={shown.password} />
      <button>Sign up</button>
    </form>
  );
}
