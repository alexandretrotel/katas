// A reporter for `node --test`: one JSON object per line.
import { inspect } from "node:util";

function describe(error) {
  const cause = error.cause ?? error;
  if (cause?.generatedMessage && "expected" in cause) {
    const [expected, actual] = [inspect(cause.expected, { depth: 5 }), inspect(cause.actual, { depth: 5 })];
    if (typeof cause.expected !== "function" && !(cause.expected instanceof RegExp) && expected !== actual) {
      return `expected ${expected}\n     got ${actual}`;
    }
  }
  if (typeof cause?.message === "string") return cause.message;
  // Node gives only the text of some errors (with a promise inside, for example): remove the stack.
  const [text] = inspect(cause).split(/\n {4}at /);
  return text.split("\n").filter((line) => !/^[+-] +at /.test(line)).join("\n");
}

export default async function* reporter(events) {
  for await (const { type, data } of events) {
    if (type === "test:stderr") yield `${JSON.stringify({ stderr: data.message })}\n`;
    if ((type === "test:pass" || type === "test:fail") && data.nesting === 0) {
      const error = type === "test:fail" ? describe(data.details.error) : undefined;
      yield `${JSON.stringify({ name: data.name, ok: type === "test:pass", error })}\n`;
    }
  }
}
