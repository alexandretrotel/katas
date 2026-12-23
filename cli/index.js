#!/usr/bin/env node
// node cli/index.js learn [folder]    the next kata, with live tests
// node cli/index.js review [folder]   do old katas again, from memory
import path from "node:path";
import { findKatas } from "./katas.js";
import { Progress, resetKata, REVIEW_AFTER_DAYS } from "./progress.js";
import { runKata } from "./run.js";
import * as screen from "./screen.js";
import { Session } from "./session.js";

const root = path.join(import.meta.dirname, "..");

// The katas after this one, then the ones before it.
function others(katas, kata) {
  const index = katas.indexOf(kata);
  return [...katas.slice(index + 1), ...katas.slice(0, index)];
}

async function open(first, { katas, progress, next, previous, enter }) {
  enter(first);
  if (process.stdin.isTTY && process.stdout.isTTY) {
    return new Session({ root, katas, progress, next, previous, enter }).start(first);
  }
  // No keyboard (CI, or a pipe): run the tests once.
  const result = await runKata(first);
  if (screen.isPassed(result)) progress.markDone(first.id);
  else process.exitCode = 1;
  console.log(`${screen.header(katas, progress)}\n\n${screen.results(first, result)}`);
}

async function learn(katas, progress) {
  const todo = (kata) => !progress.isDone(kata.id);
  const next = (kata) => others(katas, kata).find(todo);
  const previous = (kata) => katas[katas.indexOf(kata) - 1];
  const enter = (kata) => progress.setCurrent(kata.id);
  // Continue where you stopped.
  const current = katas.find((kata) => kata.id === progress.data.current);
  const first = current && !todo(current) ? next(current) : (current ?? katas.find(todo));
  await open(first ?? katas[0], { katas, progress, next, previous, enter });
}

async function review(katas, progress) {
  // The order is fixed at the start, so `n` goes through all of them.
  const queue = progress.toReview(katas);
  if (queue.length === 0) {
    console.log(`Nothing to review. A kata comes back ${REVIEW_AFTER_DAYS} days after you finish it.`);
    return;
  }
  const toReview = (kata) => progress.toReview([kata]).length > 0;
  const next = (kata) => others(queue, kata).find(toReview);
  const previous = (kata) => queue.slice(0, queue.indexOf(kata)).findLast(toReview);
  const enter = (kata) => {
    if (progress.data.katas[kata.id].reviewing) return;
    resetKata(root, kata.file);
    progress.startReview(kata.id);
  };
  await open(queue[0], { katas, progress, next, previous, enter });
}

const COMMANDS = { learn, review };

try {
  const [command = "learn", folder] = process.argv.slice(2);
  if (!Object.hasOwn(COMMANDS, command)) throw new Error("Usage: node cli/index.js <learn|review> [folder]");
  const katas = findKatas(root, folder);
  await COMMANDS[command](katas, new Progress(root));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
