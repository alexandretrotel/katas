#!/usr/bin/env node
// node cli/index.ts [kata]   opens the next kata, and runs its tests each time you save
import { type ChildProcess, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";

type Kata = { id: string; folder: string; file: string; command: string[] };

const node = (name: string) => ["node", "--test", `test/${name}.test.ts`];
const vitest = (name: string) => ["pnpm", "exec", "vitest", "run", `test/${name}.test.tsx`];
const cargo = (name: string) => ["cargo", "test", "--quiet", "--test", name];

// The learning path, in order, with the command that runs the tests.
const FOLDERS = {
  "basics/node": node,
  "basics/rust": cargo,
  "basics/react": vitest,
  "intermediate/node": node,
  "intermediate/rust": cargo,
  "intermediate/react": vitest,
  "advanced/node": node,
  "advanced/react": node,
  "advanced/postgres": cargo,
};

// In basics/rust, the order is std (s), concurrency (c), then Tokio (t).
const rustOrder = (file: string) => "sct".indexOf(file.charAt(0));

process.chdir(path.join(import.meta.dirname, ".."));

const wanted = process.argv[2] ?? "";
const katas = Object.entries(FOLDERS)
  .flatMap(([folder, command]): Kata[] =>
    fs
      .readdirSync(`katas/${folder}/src`)
      .filter((file) => file !== "lib.rs" && /\.(ts|tsx|rs)$/.test(file))
      .sort()
      .sort((a, b) => rustOrder(a) - rustOrder(b))
      .map((file) => {
        const { name } = path.parse(file);
        return { id: `${folder}/${name}`, folder: `katas/${folder}`, file: `katas/${folder}/src/${file}`, command: command(name) };
      }),
  )
  .filter(({ id }) => id.startsWith(wanted));

// One id per line: the katas you finished.
const PROGRESS = ".progress";
const done = new Set(fs.existsSync(PROGRESS) ? fs.readFileSync(PROGRESS, "utf8").split("\n") : []);
const isTodo = ({ id }: Kata) => !done.has(id);

let kata: Kata;
let tests: ChildProcess | undefined;
let watcher: fs.FSWatcher | undefined;
let timer: NodeJS.Timeout | undefined;

// The tests run in their own group, so this also stops the programs they started.
function stopTests(): void {
  if (tests?.pid && tests.exitCode === null && tests.signalCode === null) process.kill(-tests.pid, "SIGKILL");
  tests = undefined;
}

function runTests(): void {
  stopTests();
  const count = `${katas.length - katas.filter(isTodo).length}/${katas.length} done`;
  console.log(`\x1b[2J\x1b[3J\x1b[H${styleText("bold", "Katas (型)")}   ${count}\n\n${styleText("bold", kata.file)}\n`);

  const [program = "", ...args] = kata.command;
  const child = spawn(program, args, { cwd: kata.folder, detached: true, stdio: ["ignore", "inherit", "inherit"] });
  tests = child;
  child.on("error", () => console.log(`Cannot find ${program}. Run: mise run setup`));
  child.on("exit", (code) => {
    if (tests !== child) return; // a newer run has started
    if (code === 0) {
      if (isTodo(kata)) fs.appendFileSync(PROGRESS, `${kata.id}\n`);
      done.add(kata.id);
      console.log(styleText("green", "\nDone! Read your code again, then press n."));
    }
    console.log(`\n${styleText("cyan", "[n]")} next   ${styleText("cyan", "[q]")} quit`);
  });
}

function open(next: Kata): void {
  kata = next;
  watcher?.close();
  // Watch the folder and not the file: many editors replace the file when they save.
  watcher = fs.watch(path.dirname(kata.file), () => {
    clearTimeout(timer);
    timer = setTimeout(runTests, 100);
  });
  clearTimeout(timer);
  runTests();
}

function quit(): void {
  stopTests();
  process.exit();
}

function press(key: string): void {
  if (key === "q" || key === "\u0003") quit();
  if (key !== "n") return;
  const index = katas.indexOf(kata);
  const next = [...katas.slice(index + 1), ...katas.slice(0, index)].find(isTodo);
  if (next) open(next);
  else console.log("\nThere is no other kata to do here.");
}

const first = katas.find(isTodo) ?? katas[0];
if (!first) {
  console.error(`No kata starts with "${wanted}". Try: ${Object.keys(FOLDERS).join(", ")}`);
  process.exitCode = 1;
} else if (!process.stdin.isTTY) {
  console.error("Run this in a terminal.");
  process.exitCode = 1;
} else {
  process.stdin.setRawMode(true).setEncoding("utf8").on("data", press);
  // When the terminal closes, the tests must stop too.
  for (const signal of ["SIGHUP", "SIGTERM"]) process.on(signal, quit);
  open(first);
}
