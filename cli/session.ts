import fs from "node:fs";
import path from "node:path";

import { type Docs, findDocs, findHints } from "./help.ts";
import type { Kata } from "./katas.ts";
import { isDone, markDone } from "./progress.ts";
import type { TestResult } from "./reporters/print.ts";
import { drawCrash, drawDocs, drawRunning, drawTests, findBlocked, isPassed } from "./screen.ts";
import { runTests } from "./tests.ts";

const SAVE_DELAY = 100;
const LEFT = "\u001B[D";
const RIGHT = "\u001B[C";

export function startSession(katas: Kata[], first: Kata): void {
  let kata = first;
  let docs: Docs;
  let hints: string[];
  let tests: TestResult[] | undefined;
  let crash: string | undefined;
  let page: number | undefined;
  let hinted: string | undefined;
  let running = new AbortController();
  let watcher: fs.FSWatcher | undefined;
  let timer: NodeJS.Timeout | undefined;

  function findHint() {
    const blocked = findBlocked(tests ?? []);
    const text = blocked && hints[tests?.indexOf(blocked) ?? -1];
    return text ? { text, test: blocked.name, isShown: hinted === blocked.name } : undefined;
  }

  function show(): void {
    if (page !== undefined) drawDocs(katas, kata, docs, page);
    else if (crash !== undefined) drawCrash(katas, kata, crash);
    else if (tests) drawTests(katas, kata, tests, findHint());
    else drawRunning(katas, kata);
  }

  async function test(): Promise<void> {
    running.abort();
    const { signal } = (running = new AbortController());
    tests = crash = page = undefined;
    show();
    try {
      tests = await runTests(kata, signal);
      if (tests.every(isPassed)) markDone(kata);
    } catch (error) {
      if (signal.aborted) return;
      crash = (error as Error).message;
    }
    show();
  }

  function open(next: Kata): void {
    kata = next;
    docs = findDocs(kata);
    hints = findHints(kata);
    hinted = undefined;
    clearTimeout(timer);
    watcher?.close();
    watcher = fs.watch(path.join(kata.folder, "src"), () => {
      clearTimeout(timer);
      timer = setTimeout(test, SAVE_DELAY);
    });
    void test();
  }

  function openNext(): void {
    const index = katas.indexOf(kata);
    const next = [...katas.slice(index), ...katas.slice(0, index)].find((other) => !isDone(other));
    if (tests?.every(isPassed) && next) open(next);
  }

  function toggleHint(): void {
    const hint = findHint();
    if (!hint || page !== undefined) return;
    hinted = hint.isShown ? undefined : hint.test;
    show();
  }

  function toggleDocs(): void {
    page = page === undefined ? 0 : undefined;
    show();
  }

  function turnPage(step: number): void {
    if (page === undefined || !docs.apis[page + step]) return;
    page += step;
    show();
  }

  function quit(): void {
    running.abort();
    process.exit();
  }

  process.stdin
    .setRawMode(true)
    .setEncoding("utf8")
    .on("data", (key: string) => {
      if (key === "n") openNext();
      if (key === "h") toggleHint();
      if (key === "d") toggleDocs();
      if (key === LEFT) turnPage(-1);
      if (key === RIGHT) turnPage(1);
      if (key === "q" || key === "\u0003") quit();
    });
  for (const signal of ["SIGHUP", "SIGTERM"]) process.on(signal, quit);
  open(kata);
}
