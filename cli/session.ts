import fs from "node:fs";
import path from "node:path";

import type { Kata } from "./katas.ts";
import { isDone, markDone } from "./progress.ts";
import { isPassed } from "./reporters/print.ts";
import { drawCrash, drawRunning, drawTests } from "./screen.ts";
import { runTests } from "./tests.ts";

const SAVE_DELAY = 100;

export function startSession(katas: Kata[], first: Kata): void {
  let kata = first;
  let passed = false;
  let running = new AbortController();
  let watcher: fs.FSWatcher | undefined;
  let timer: NodeJS.Timeout | undefined;

  async function test(): Promise<void> {
    running.abort();
    const { signal } = (running = new AbortController());
    passed = false;
    drawRunning(katas, kata);
    try {
      const tests = await runTests(kata, signal);
      passed = tests.every(isPassed);
      if (passed) markDone(kata);
      drawTests(katas, kata, tests);
    } catch (error) {
      if (!signal.aborted) drawCrash(katas, kata, (error as Error).message);
    }
  }

  function open(next: Kata): void {
    kata = next;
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
    if (passed && next) open(next);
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
      if (key === "q" || key === "\u0003") quit();
    });
  for (const signal of ["SIGHUP", "SIGTERM"]) process.on(signal, quit);
  open(kata);
}
