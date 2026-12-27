import { stripVTControlCharacters, styleText } from "node:util";

import type { Docs } from "./help.ts";
import type { Kata } from "./katas.ts";
import { isDone } from "./progress.ts";
import type { TestResult } from "./reporters/print.ts";

const BAR_WIDTH = 20;
const MAX_ERROR_LINES = 10;
const MAX_WIDTH = 90;

export const isPassed = ({ error }: TestResult) => error === undefined;
const isTodo = ({ error }: TestResult) =>
  /^TODO|^not yet implemented|Error: TODO\b|but got 'TODO'$/.test(error ?? "");
const isFailed = (test: TestResult) => !isPassed(test) && !isTodo(test);

export const findBlocked = (tests: TestResult[]): TestResult | undefined =>
  tests.find(isFailed) ?? tests.find(isTodo);

const key = (letter: string, name: string) => `${styleText("cyan", `[${letter}]`)} ${name}`;

function draw(katas: Kata[], kata: Kata, score: string, body: string[], keys: string[]): void {
  const done = katas.filter(isDone).length;
  const filled = Math.floor((done / katas.length) * BAR_WIDTH);
  const bar =
    styleText("green", "█".repeat(filled)) + styleText("dim", "░".repeat(BAR_WIDTH - filled));
  const header = `${styleText("bold", "Katas (型)")}   ${done}/${katas.length} done   ${bar}`;
  const title = `${styleText("bold", kata.file)}   ${score}`;
  console.clear();
  console.log([header, title, ...body, [...keys, key("q", "quit")].join("   ")].join("\n\n"));
}

export function drawRunning(katas: Kata[], kata: Kata): void {
  draw(katas, kata, "", ["  Running the tests..."], []);
}

export function drawCrash(katas: Kata[], kata: Kata, message: string): void {
  draw(katas, kata, "", [indent(message)], [key("d", "docs")]);
}

export function drawTests(
  katas: Kata[],
  kata: Kata,
  tests: TestResult[],
  hint: { text: string; isShown: boolean } | undefined,
): void {
  const passed = tests.filter(isPassed).length;
  const score = `${passed}/${tests.length}`;
  const list = tests.map(testLine).join("\n");
  if (passed === tests.length) {
    const message = katas.every(isDone)
      ? "Done! There is no other kata to do here."
      : "Done! Read your code again, then press n.";
    const keys = katas.every(isDone) ? [] : [key("n", "next")];
    const body = [list, styleText("green", message)];
    return draw(katas, kata, score, body, [...keys, key("d", "docs")]);
  }
  const failed = tests.find(isFailed);
  const error = failed ? [`  ${styleText("red", failed.name)}\n${indent(failed.error ?? "")}`] : [];
  const shownHint = hint?.isShown
    ? [`  ${styleText("yellow", "Hint")}\n${paragraph(hint.text)}`]
    : [];
  const hintKey = hint ? [key("h", hint.isShown ? "hide hint" : "hint")] : [];
  draw(katas, kata, score, [list, ...error, ...shownHint], [...hintKey, key("d", "docs")]);
}

export function drawDocs(katas: Kata[], kata: Kata, { link, apis }: Docs, page: number): void {
  const api = apis[page];
  if (!api)
    return draw(
      katas,
      kata,
      "docs",
      ["  There are no docs for this kata yet."],
      [key("d", "back")],
    );
  const title = `  ${styleText("bold", api.name)}   ${styleText("dim", `${page + 1}/${apis.length}`)}`;
  const code = api.code
    .split("\n")
    .map((line) => `    ${styleText("yellow", line)}`)
    .join("\n");
  const body = [title, paragraph(api.text), ...(api.code ? [code] : [])];
  const arrows = apis.length > 1 ? [key("←/→", "other API")] : [];
  const source = `  ${styleText("dim", link)}`;
  draw(katas, kata, "docs", [...body, source], [...arrows, key("d", "back")]);
}

function paragraph(text: string): string {
  const width = Math.min(process.stdout.columns, MAX_WIDTH) - 2;
  const styled = text.replace(/`([^`]+)`/g, (_, code: string) => styleText("cyan", code));
  const lines = [""];
  for (const word of styled.split(/\s+/)) {
    const line = `${lines.at(-1)} ${word}`.trimStart();
    if (stripVTControlCharacters(line).length > width) lines.push(word);
    else lines[lines.length - 1] = line;
  }
  return lines.map((line) => `  ${line}`).join("\n");
}

function testLine(test: TestResult): string {
  if (isPassed(test)) return `  ${styleText("green", "✓")} ${test.name}`;
  if (isTodo(test)) return styleText("dim", `  · ${test.name}`);
  return `  ${styleText("red", "✗")} ${test.name}`;
}

function indent(message: string): string {
  const lines = message.split("\n");
  const shown =
    lines.length > MAX_ERROR_LINES ? [...lines.slice(0, MAX_ERROR_LINES), "..."] : lines;
  return shown.map((line) => `  ${line}`).join("\n");
}
