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

async function open(katas, progress, first, onNext) {
  if (process.stdin.isTTY && process.stdout.isTTY) {
    return new Session({ root, katas, progress, onNext }).start(first);
  }
  // No keyboard (CI, or a pipe): run the tests once.
  const result = await runKata(first);
  if (screen.isPassed(result)) progress.markDone(first.id);
  else process.exitCode = 1;
  console.log(`${screen.header(katas, progress)}\n\n${screen.results(first, result)}`);
}

async function learn(katas, progress) {
  const todo = (kata) => !progress.isDone(kata.id);
  const current = katas.find((kata) => kata.id === progress.data.current);
  const first = current && todo(current) ? current : (katas.find(todo) ?? katas[0]);
  // The next kata to do after this one. At the end, go back to the ones you skipped.
  const next = (kata) => {
    const index = katas.indexOf(kata);
    return [...katas.slice(index + 1), ...katas.slice(0, index)].find(todo) ?? null;
  };
  await open(katas, progress, first, next);
}

async function review(katas, progress) {
  const begin = (kata) => {
    if (!progress.data.katas[kata.id].reviewing) {
      resetKata(root, kata.file);
      progress.startReview(kata.id);
    }
    return kata;
  };
  const [first] = progress.toReview(katas);
  if (!first) {
    console.log(`Nothing to review. A kata comes back ${REVIEW_AFTER_DAYS} days after you finish it.`);
    return;
  }
  const next = (kata) => {
    const [following] = progress.toReview(katas).filter(({ id }) => id !== kata.id);
    return following ? begin(following) : null;
  };
  await open(katas, progress, begin(first), next);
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
