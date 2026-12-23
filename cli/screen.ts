import { styleText } from "node:util";

import type { Kata } from "./katas.ts";
import { isDone } from "./progress.ts";
import type { TestResult } from "./reporters/print.ts";

const BAR_WIDTH = 20;
const MAX_ERROR_LINES = 10;

export const isPassed = ({ error }: TestResult) => error === undefined;
export const isTodo = ({ error }: TestResult) =>
  /^TODO|^not yet implemented|Error: TODO\b|but got 'TODO'$/.test(error ?? "");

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
  draw(katas, kata, "", [indent(message)], []);
}

export function drawTests(katas: Kata[], kata: Kata, tests: TestResult[]): void {
  const passed = tests.filter(isPassed).length;
  const score = `${passed}/${tests.length}`;
  const list = tests.map(testLine).join("\n");
  if (passed === tests.length) {
    const message = katas.every(isDone)
      ? "Done! There is no other kata to do here."
      : "Done! Read your code again, then press n.";
    const keys = katas.every(isDone) ? [] : [key("n", "next")];
    return draw(katas, kata, score, [list, styleText("green", message)], keys);
  }
  const failed = tests.find((test) => !isPassed(test) && !isTodo(test));
  const error = failed ? [`  ${styleText("red", failed.name)}\n${indent(failed.error ?? "")}`] : [];
  draw(katas, kata, score, [list, ...error], []);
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
