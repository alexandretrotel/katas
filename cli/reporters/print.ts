export type TestResult = { name: string; error?: string | undefined };

export const isPassed = ({ error }: TestResult) => error === undefined;
export const isTodo = ({ error }: TestResult) =>
  /^TODO|^not yet implemented|Error: TODO\b|but got 'TODO'$/.test(error ?? "");

const MARK = "@kata ";

export const printTest = (test: TestResult): string => `\n${MARK}${JSON.stringify(test)}\n`;

export const withoutStack = (text: string): string => text.replace(/\n\s+at [\s\S]*/, "");

export function readTests(output: string): TestResult[] {
  return output
    .split("\n")
    .filter((line) => line.startsWith(MARK))
    .map((line) => JSON.parse(line.slice(MARK.length)));
}
