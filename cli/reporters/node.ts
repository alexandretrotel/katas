import type { TestEvent } from "node:test/reporters";

import { printTest, withoutStack } from "./print.ts";

export default async function* reporter(events: AsyncIterable<TestEvent>): AsyncGenerator<string> {
  for await (const { type, data } of events) {
    if (type === "test:pass" && data.nesting === 0) yield printTest({ name: data.name });
    if (type === "test:fail" && data.nesting === 0) {
      const { cause, message } = data.details.error;
      const text = cause instanceof Error ? (cause.stack ?? cause.message) : message;
      yield printTest({
        name: data.name,
        error: withoutStack(text).replace(/^AssertionError.*?: /, ""),
      });
    }
  }
}
