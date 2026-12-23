import type { Reporter, TestModule } from "vitest/node";

import { printTest } from "./print.ts";

export default class KataReporter implements Reporter {
  onTestModuleEnd(module: TestModule): void {
    for (const { message } of module.errors())
      process.stdout.write(printTest({ name: module.relativeModuleId, error: message }));
    for (const test of module.children.allTests()) {
      process.stdout.write(
        printTest({ name: test.name, error: test.result().errors?.[0]?.message }),
      );
    }
  }
}
