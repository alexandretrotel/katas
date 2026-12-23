// A reporter for `node --test`: one JSON object per line.
import type { AssertionError } from "node:assert";
import type { TestEvent } from "node:test/reporters";
import { inspect } from "node:util";
import type { ReporterEvent } from "./run.ts";

const line = (event: ReporterEvent) => `${JSON.stringify(event)}\n`;

function describe(error: Error): string {
  const cause = (error.cause ?? error) as Partial<AssertionError>;
  if (cause?.generatedMessage && "expected" in cause) {
    const [expected, actual] = [inspect(cause.expected, { depth: 5 }), inspect(cause.actual, { depth: 5 })];
    if (typeof cause.expected !== "function" && !(cause.expected instanceof RegExp) && expected !== actual) {
      return `expected ${expected}\n     got ${actual}`;
    }
  }
  if (typeof cause?.message === "string") return cause.message;
  // Node gives only the text of some errors (with a promise inside, for example): remove the stack.
  return inspect(cause)
    .replace(/\n {4}at [\s\S]*/, "")
   .split("\n")
    .filter((text) => !/^[+-] +at /.test(text))
    .join("\n");
}

export default async function* reporter(events: AsyncIterable<TestEvent>): AsyncGenerator<string> {
  for await (const { type, data } of events) {
    if (type === "test:stderr") yield line({ stderr: data.message });
    if ((type === "test:pass" || type === "test:fail") && data.nesting === 0) {
      const error = type === "test:fail" ? describe(data.details.error) : undefined;
      yield line({ name: data.name, ok: type === "test:pass", error });
    }
  }
}
