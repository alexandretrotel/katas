import fs from "node:fs";
import path from "node:path";

import { type Docs, findDocs, findHints } from "./help.ts";
import type { Kata } from "./katas.ts";
import { isDone, record, restore, stash } from "./progress.ts";
import type { TestResult } from "./reporters/print.ts";
import { drawCrash, drawDocs, drawRunning, drawTests, findBlocked, isPassed } from "./screen.ts";
import { runTests } from "./tests.ts";

const SAVE_DELAY = 100;
const LEFT = "\u001B[D";
const RIGHT = "\u001B[C";

export function startSession(katas: Kata[], queue: Kata[]): void {
  let kata = queue[0] as Kata;
  let isReview = false;
  let docs: Docs;
  let hints: string[];
  let tests: TestResult[] | undefined;
  let crash: string | undefined;
  let page: number | undefined;
  let hinted: string | undefined;
  let helped = false;
  let started = 0;
  let time = "";
  let nextReview: string | undefined;
  let running = new AbortController();
  let watcher: fs.FSWatcher | undefined;
  let timer: NodeJS.Timeout | undefined;

  const findNext = () => queue[queue.indexOf(kata) + 1] ?? katas.find((other) => !isDone(other));

  function findHint() {
    const blocked = findBlocked(tests ?? []);
    const text = blocked && hints[tests?.indexOf(blocked) ?? -1];
    return text ? { text, test: blocked.name, isShown: hinted === blocked.name } : undefined;
  }

  function doneText(): string {
    const then = queue[queue.indexOf(kata) + 1]
      ? "Read your code again, then press n."
      : findNext()
        ? "Session done! Come back tomorrow, or press n for one more new kata."
        : "Session done! Come back tomorrow.";
    return `${isReview ? "Reviewed" : "Done"} in ${time}. Next review on ${nextReview}. ${then}`;
  }

  function show(): void {
    const top = `Session ${queue.indexOf(kata) + 1}/${queue.length} · ${isReview ? "review" : "new"}`;
    if (page !== undefined) drawDocs(top, kata, docs, page);
    else if (crash !== undefined) drawCrash(top, kata, crash);
    else if (tests) drawTests(top, kata, tests, findHint(), doneText(), !!findNext());
    else drawRunning(top, kata);
  }

  async function test(): Promise<void> {
    running.abort();
    const { signal } = (running = new AbortController());
    tests = crash = page = undefined;
    show();
    try {
      tests = await runTests(kata, signal);
      if (tests.every(isPassed) && !nextReview) {
        const seconds = Math.round((Date.now() - started) / 1000);
        time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
        nextReview = record(kata, helped);
      }
    } catch (error) {
      if (signal.aborted) return;
      crash = (error as Error).message;
    }
    show();
  }

  function open(next: Kata): void {
    clearTimeout(timer);
    watcher?.close();
    restore();
    kata = next;
    isReview = isDone(kata);
    if (isReview) stash(kata);
    if (!queue.includes(kata)) queue.push(kata);
    docs = findDocs(kata);
    hints = findHints(kata);
    hinted = nextReview = undefined;
    helped = false;
    started = Date.now();
    watcher = fs.watch(path.join(kata.folder, "src"), () => {
      clearTimeout(timer);
      timer = setTimeout(test, SAVE_DELAY);
    });
    void test();
  }

  function openNext(): void {
    const next = findNext();
    if (nextReview && next) open(next);
  }

  function toggleHint(): void {
    const hint = findHint();
    if (!hint || page !== undefined) return;
    hinted = hint.isShown ? undefined : hint.test;
    helped = true;
    show();
  }

  function toggleDocs(): void {
    page = page === undefined ? 0 : undefined;
    helped = true;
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
  process.on("exit", restore);
  open(kata);
}
