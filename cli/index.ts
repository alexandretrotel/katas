#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";
import { isTodo, type Kata, type Kind, type Result, runKata } from "./run.ts";

const FOLDERS: Record<string, Kind> = {
  "basics/node": "node",
  "basics/rust": "cargo",
  "basics/react": "vitest",
  "intermediate/node": "node",
  "intermediate/rust": "cargo",
  "intermediate/react": "vitest",
  "advanced/node": "node",
  "advanced/react": "node",
  "advanced/postgres": "cargo",
};

const rustOrder = (file: string) => "sct".indexOf(file.charAt(0));

process.chdir(path.join(import.meta.dirname, ".."));

const wanted = process.argv[2] ?? "";
const katas = Object.entries(FOLDERS)
  .flatMap(([folder, kind]): Kata[] =>
    fs
      .readdirSync(`katas/${folder}/src`)
      .filter((file) => file !== "lib.rs" && /\.(ts|tsx|rs)$/.test(file))
      .sort()
      .sort((a, b) => rustOrder(a) - rustOrder(b))
      .map((file) => {
        const { name } = path.parse(file);
        return { id: `${folder}/${name}`, name, kind, cwd: path.resolve("katas", folder), file: `katas/${folder}/src/${file}` };
      }),
  )
  .filter(({ id }) => id.startsWith(wanted));

const PROGRESS = ".progress";
const done = new Set(fs.existsSync(PROGRESS) ? fs.readFileSync(PROGRESS, "utf8").split("\n") : []);
const isLeft = ({ id }: Kata) => !done.has(id);

let kata: Kata;
let running: AbortController | undefined;
let watcher: fs.FSWatcher | undefined;
let timer: NodeJS.Timeout | undefined;

const MAX_ERROR_LINES = 10;

function show({ tests, problem }: Result): string {
  const lines = tests.map((test) => {
    if (test.ok) return `${styleText("green", "✓")} ${test.name}`;
    return isTodo(test) ? styleText("dim", `· ${test.name}`) : `${styleText("red", "✗")} ${test.name}`;
  });
  const failed = tests.find((test) => !test.ok && !isTodo(test));
  const message = problem ?? failed?.error;
  if (message) {
    const all = message.split("\n");
    if (lines.length > 0) lines.push("");
    if (failed) lines.push(styleText("red", failed.name));
    lines.push(...all.slice(0, MAX_ERROR_LINES), ...(all.length > MAX_ERROR_LINES ? ["..."] : []));
  }
  return lines.map((line) => `  ${line}`).join("\n");
}

function draw(body: string): void {
  const count = `${katas.length - katas.filter(isLeft).length}/${katas.length} done`;
  const title = `${styleText("bold", "Katas (型)")}   ${count}\n\n${styleText("bold", kata.file)}`;
  const keys = `${styleText("cyan", "[n]")} next   ${styleText("cyan", "[q]")} quit`;
  console.log(`\x1b[2J\x1b[3J\x1b[H${title}\n\n${body}\n\n${keys}`);
}

async function runTests(): Promise<void> {
  running?.abort();
  const { signal } = (running = new AbortController());
  draw("  Running the tests...");
  const result = await runKata(kata, signal);
  if (signal.aborted) return;
  const passed = !result.problem && result.tests.length > 0 && result.tests.every((test) => test.ok);
  if (passed && isLeft(kata)) {
    fs.appendFileSync(PROGRESS, `${kata.id}\n`);
    done.add(kata.id);
  }
  draw(show(result) + (passed ? styleText("green", "\n\nDone! Read your code again, then press n.") : ""));
}

function open(next: Kata): void {
  kata = next;
  watcher?.close();
  watcher = fs.watch(path.dirname(kata.file), () => {
    clearTimeout(timer);
    timer = setTimeout(runTests, 100);
  });
  clearTimeout(timer);
  runTests();
}

function quit(): void {
  running?.abort();
  process.exit();
}

function press(key: string): void {
  if (key === "q" || key === "\u0003") quit();
  if (key !== "n") return;
  const index = katas.indexOf(kata);
  const next = [...katas.slice(index + 1), ...katas.slice(0, index)].find(isLeft);
  if (next) open(next);
  else console.log("\nThere is no other kata to do here.");
}

const first = katas.find(isLeft) ?? katas[0];
if (!first) {
  console.error(`No kata starts with "${wanted}". Try: ${Object.keys(FOLDERS).join(", ")}`);
  process.exitCode = 1;
} else if (!process.stdin.isTTY) {
  console.error("Run this in a terminal.");
  process.exitCode = 1;
} else {
  process.stdin.setRawMode(true).setEncoding("utf8").on("data", press);
  for (const signal of ["SIGHUP", "SIGTERM"]) process.on(signal, quit);
  open(first);
}
