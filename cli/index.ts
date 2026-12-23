#!/usr/bin/env node
// node cli/index.ts learn [folder]    the next kata, with live tests
// node cli/index.ts review [folder]   do old katas again, from memory
import path from "node:path";
import { findKatas, type Kata } from "./katas.ts";
import { Progress, resetKata, REVIEW_AFTER_DAYS } from "./progress.ts";
import { runKata } from "./run.ts";
import * as screen from "./screen.ts";
import { Session, type SessionOptions } from "./session.ts";

const root = path.join(import.meta.dirname, "..");

// The katas after this one, then the ones before it.
function others(katas: Kata[], kata: Kata): Kata[] {
  const index = katas.indexOf(kata);
  return [...katas.slice(index + 1), ...katas.slice(0, index)];
}

async function open(first: Kata, options: SessionOptions): Promise<void> {
  const { katas, progress } = options;
  options.enter(first);
  if (process.stdin.isTTY && process.stdout.isTTY) {
    return new Session(first, options).start();
  }
  // No keyboard (CI, or a pipe): run the tests once.
  const result = await runKata(first);
  if (screen.isPassed(result)) progress.markDone(first.id);
  else process.exitCode = 1;
  console.log(`${screen.header(katas, progress)}\n\n${screen.results(first, result)}`);
}

async function learn(katas: Kata[], progress: Progress): Promise<void> {
  const todo = (kata: Kata) => !progress.isDone(kata.id);
  const next = (kata: Kata) => others(katas, kata).find(todo);
  const previous = (kata: Kata) => katas[katas.indexOf(kata) - 1];
  const enter = (kata: Kata) => progress.setCurrent(kata.id);
  // Continue where you stopped.
  const current = katas.find((kata) => kata.id === progress.data.current);
  const first = current && !todo(current) ? next(current) : (current ?? katas.find(todo));
  await open(first ?? katas[0]!, { root, katas, progress, next, previous, enter });
}

async function review(katas: Kata[], progress: Progress): Promise<void> {
  // The order is fixed at the start, so `n` goes through all of them.
  const queue = progress.toReview(katas);
  const [first] = queue;
  if (!first) {
    console.log(`Nothing to review. A kata comes back ${REVIEW_AFTER_DAYS} days after you finish it.`);
    return;
  }
  const toReview = (kata: Kata) => progress.toReview([kata]).length > 0;
  const next = (kata: Kata) => others(queue, kata).find(toReview);
  const previous = (kata: Kata) => queue.slice(0, queue.indexOf(kata)).findLast(toReview);
  const enter = (kata: Kata) => {
    if (progress.data.katas[kata.id]?.reviewing) return;
    resetKata(root, kata.file);
    progress.startReview(kata.id);
  };
  await open(first, { root, katas, progress, next, previous, enter });
}

const COMMANDS = { learn, review };

try {
  const [command = "learn", folder] = process.argv.slice(2);
  if (command !== "learn" && command !== "review") throw new Error("Usage: node cli/index.ts <learn|review> [folder]");
  const katas = findKatas(root, folder);
  await COMMANDS[command](katas, new Progress(root));
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
