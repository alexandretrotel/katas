// These functions only build text. They print nothing.
import { styleText } from "node:util";
import type { Kata } from "./katas.ts";
import type { Progress } from "./progress.ts";
import { isTodo, type Result } from "./run.ts";

const MAX_ERROR_LINES = 10;
const BAR = 20;

export function header(katas: Kata[], progress: Progress): string {
  const done = katas.filter((kata) => progress.isDone(kata.id)).length;
  const filled = Math.floor((done / katas.length) * BAR);
  const bar = styleText("green", "█".repeat(filled)) + styleText("dim", "░".repeat(BAR - filled));
  return `${styleText("bold", "Katas (型)")}   ${done}/${katas.length} done   ${bar}`;
}

export function results(kata: Kata, result: Result): string {
  const lines = [];
  const passed = result.tests.filter((test) => test.ok).length;
  const count = result.tests.length > 0 ? `   ${passed}/${result.tests.length}` : "";
  lines.push(styleText("bold", kata.file) + count);
  if (result.tests.length > 0) lines.push("");
  for (const test of result.tests) {
    if (test.ok) lines.push(`  ${styleText("green", "✓")} ${test.name}`);
    else if (isTodo(test)) lines.push(styleText("dim", `  · ${test.name}`));
    else lines.push(`  ${styleText("red", "✗")} ${test.name}`);
  }
  // Only the first real error: one problem at a time.
  const failed = result.tests.find((test) => !test.ok && !isTodo(test));
  const message = result.problem ?? failed?.error;
  if (message) {
    const all = message.split("\n");
    const shown = all.slice(0, MAX_ERROR_LINES);
    if (all.length > shown.length) shown.push("...");
    const title = failed && !result.problem ? [styleText("red", failed.name)] : [];
    lines.push("", ...[...title, ...shown].map((line) => `  ${line}`));
  }
  return lines.join("\n");
}

export function isPassed(result: Result): boolean {
  return !result.problem && result.tests.length > 0 && result.tests.every((test) => test.ok);
}

export function keys(names: Record<string, string>): string {
  return Object.entries(names)
    .map(([key, name]) => `${styleText("cyan", `[${key}]`)} ${name}`)
    .join("   ");
}

// One line per folder, and one mark per kata.
export function list(katas: Kata[], progress: Progress, current: Kata): string {
  const folders = Map.groupBy(katas, (kata) => kata.folder);
  const width = Math.max(...[...folders.keys()].map((folder) => folder.length));
  const lines = [...folders].map(([folder, group]) => {
    const marks = group.map((kata) => {
      if (kata.id === current.id) return styleText("cyan", "●");
      return progress.isDone(kata.id) ? styleText("green", "✓") : styleText("dim", "·");
    });
    const done = group.filter((kata) => progress.isDone(kata.id)).length;
    return `  ${folder.padEnd(width)}  ${marks.join("")}  ${done}/${group.length}`;
  });
  return `${lines.join("\n")}\n\n  ${styleText("cyan", "●")} you are here: ${current.file}`;
}
