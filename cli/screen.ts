import { stripVTControlCharacters, styleText } from "node:util";

import type { Docs } from "./help.ts";
import type { Kata } from "./katas.ts";
import type { TestResult } from "./reporters/print.ts";

const MAX_ERROR_LINES = 10;
const MAX_WIDTH = 90;

export const isPassed = ({ error }: TestResult) => error === undefined;
const isTodo = ({ error }: TestResult) =>
  /^TODO|^not yet implemented|Error: TODO\b|but got 'TODO'$/.test(error ?? "");
const isFailed = (test: TestResult) => !isPassed(test) && !isTodo(test);

export const findBlocked = (tests: TestResult[]): TestResult | undefined =>
  tests.find(isFailed) ?? tests.find(isTodo);

const key = (letter: string, name: string) => `${styleText("cyan", `[${letter}]`)} ${name}`;

function draw(top: string, kata: Kata, score: string, body: string[], keys: string[]): void {
  const header = `${styleText("bold", "Katas (型)")}   ${top}`;
  const title = `${styleText("bold", kata.file)}   ${score}`;
  console.clear();
  console.log([header, title, ...body, [...keys, key("q", "quit")].join("   ")].join("\n\n"));
}

export function drawRunning(top: string, kata: Kata): void {
  draw(top, kata, "", ["  Running the tests..."], []);
}

export function drawCrash(top: string, kata: Kata, message: string): void {
  draw(top, kata, "", [indent(message)], [key("d", "docs")]);
}

export function drawTests(
  top: string,
  kata: Kata,
  tests: TestResult[],
  hint: { text: string; isShown: boolean } | undefined,
  done: string,
  hasNext: boolean,
): void {
  const passed = tests.filter(isPassed).length;
  const score = `${passed}/${tests.length}`;
  const list = tests.map(testLine).join("\n");
  if (passed === tests.length) {
    const keys = hasNext ? [key("n", "next")] : [];
    return draw(top, kata, score, [list, styleText("green", done)], [...keys, key("d", "docs")]);
  }
  const failed = tests.find(isFailed);
  const error = failed ? [`  ${styleText("red", failed.name)}\n${indent(failed.error ?? "")}`] : [];
  const shownHint = hint?.isShown
    ? [`  ${styleText("yellow", "Hint")}\n${paragraph(hint.text)}`]
    : [];
  const hintKey = hint ? [key("h", hint.isShown ? "hide hint" : "hint")] : [];
  draw(top, kata, score, [list, ...error, ...shownHint], [...hintKey, key("d", "docs")]);
}

export function drawDocs(top: string, kata: Kata, { link, apis }: Docs, page: number): void {
  const api = apis[page];
  if (!api)
    return draw(top, kata, "docs", ["  There are no docs for this kata yet."], [key("d", "back")]);
  const title = `  ${styleText("bold", api.name)}   ${styleText("dim", `${page + 1}/${apis.length}`)}`;
  const code = api.code
    .split("\n")
    .map((line) => `    ${styleText("yellow", line)}`)
    .join("\n");
  const body = [title, paragraph(api.text), ...(api.code ? [code] : [])];
  const arrows = apis.length > 1 ? [key("←/→", "other API")] : [];
  const source = `  ${styleText("dim", link)}`;
  draw(top, kata, "docs", [...body, source], [...arrows, key("d", "back")]);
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
