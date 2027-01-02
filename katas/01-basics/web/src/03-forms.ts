// API: new FormData(form) · formData.getAll · form.elements · input.validity · checkValidity · setCustomValidity

// { email: "ann@x.dev", city: "Lyon" }: one entry per field with a name.
export function readForm(form: HTMLFormElement): Record<string, string> {
  throw new Error("TODO");
}

// The checked values of the checkboxes with this name: ["js", "css"]
export function readChoices(form: HTMLFormElement, name: string): string[] {
  throw new Error("TODO");
}

// Writes the values in the inputs with these names. Ignores the names that are not in the form.
export function fillForm(form: HTMLFormElement, values: Record<string, string>): void {
  throw new Error("TODO");
}

// What is wrong with the input, from its HTML attributes (required, type="email"...):
// "missing" if it is required and empty, "invalid" for any other problem, or null.
export function problemOf(input: HTMLInputElement): "missing" | "invalid" | null {
  throw new Error("TODO");
}

// Both passwords must be the same: if not, `confirm` has the error "Not the same password".
// When they are the same again, the error goes away.
export function checkSame(password: HTMLInputElement, confirm: HTMLInputElement): void {
  throw new Error("TODO");
}
