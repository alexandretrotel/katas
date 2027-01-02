// API: new FormData(form) · formData.getAll · form.elements · input.validity · checkValidity · setCustomValidity

// { email: "ann@x.dev", city: "Lyon" }: one entry per field with a name.
export function readForm(form: HTMLFormElement): Record<string, string> {
  return Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, String(value)]));
}

// The checked values of the checkboxes with this name: ["js", "css"]
export function readChoices(form: HTMLFormElement, name: string): string[] {
  return new FormData(form).getAll(name).map(String);
}

// Writes the values in the inputs with these names. Ignores the names that are not in the form.
export function fillForm(form: HTMLFormElement, values: Record<string, string>): void {
  for (const [name, value] of Object.entries(values)) {
    const input = form.elements.namedItem(name);
    if (input instanceof HTMLInputElement) input.value = value;
  }
}

// What is wrong with the input, from its HTML attributes (required, type="email"...):
// "missing" if it is required and empty, "invalid" for any other problem, or null.
export function problemOf(input: HTMLInputElement): "missing" | "invalid" | null {
  if (input.validity.valueMissing) return "missing";
  return input.checkValidity() ? null : "invalid";
}

// Both passwords must be the same: if not, `confirm` has the error "Not the same password".
// When they are the same again, the error goes away.
export function checkSame(password: HTMLInputElement, confirm: HTMLInputElement): void {
  confirm.setCustomValidity(password.value === confirm.value ? "" : "Not the same password");
}
