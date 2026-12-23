// Learn: errors are computed from the values, not saved in the state · aria-invalid · role="alert"
import { type ChangeEvent, type ReactNode, type SubmitEvent, useState } from "react";

type Values = { email: string; password: string };
type Errors = { email?: string; password?: string };
type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string | undefined;
};

// Returns an object with one message per bad field, or {} if everything is right.
//   email without "@"             → { email: "This is not an email" }
//   password with less than 8     → { password: "Use 8 characters or more" }
export function validate({ email, password }: Values): Errors {
  const errors: Errors = {};
  if (!email.includes("@")) errors.email = "This is not an email";
  if (password.length < 8) errors.password = "Use 8 characters or more";
  return errors;
}

// <label>(label)<input name={name} value onChange aria-invalid /></label>
// and <p role="alert">(error)</p>, only if there is an error.
// aria-invalid is true or false. onChange receives the event.
export function Field({ label, name, value, onChange, error }: FieldProps): ReactNode {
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
export function SignupForm({ onSignup }: { onSignup: (values: Values) => void }): ReactNode {
  const [values, setValues] = useState<Values>({ email: "", password: "" });
  const [submitted, setSubmitted] = useState(false);
  const errors = validate(values);
  const shown: Errors = submitted ? errors : {};
  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    setValues({ ...values, [event.target.name]: event.target.value });
  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) onSignup(values);
  }
  return (
    <form onSubmit={handleSubmit}>
      <Field
        label="Email"
        name="email"
        value={values.email}
        onChange={handleChange}
        error={shown.email}
      />
      <Field
        label="Password"
        name="password"
        value={values.password}
        onChange={handleChange}
        error={shown.password}
      />
      <button>Sign up</button>
    </form>
  );
}
