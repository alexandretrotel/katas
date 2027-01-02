#!/usr/bin/env node
import { parseArgs } from "node:util";

import { FOLDERS, findKatas } from "./katas.ts";
import { dueOf, isDone, isDue, restore } from "./progress.ts";
import { startSession } from "./session.ts";

const MAX_REVIEWS = 3;
const HELP = `Usage: pnpm learn [kata]

Plans a session: the katas to review, then one new kata.

  kata        a level, a folder or one kata: basics, intermediate/react, basics/node/01
  -h, --help  show this help`;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function readArgs() {
  try {
    const { values, positionals } = parseArgs({
      allowPositionals: true,
      options: { help: { type: "boolean", short: "h" } },
    });
    if (positionals.length > 1) fail(`Give only one kata.\n\n${HELP}`);
    return { help: values.help, wanted: positionals[0] ?? "" };
  } catch (error) {
    return fail(`${(error as Error).message}\n\n${HELP}`);
  }
}

function learn(wanted: string): void {
  const katas = findKatas(wanted);
  if (katas.length === 0)
    fail(`No kata matches "${wanted}". Try: ${Object.keys(FOLDERS).join(", ")}`);
  if (!process.stdin.isTTY) fail("Run this in a terminal.");
  restore();
  const reviews = katas.filter(isDue).sort((a, b) => dueOf(a).localeCompare(dueOf(b)));
  const fresh = katas.filter((kata) => !isDone(kata));
  const queue = [...reviews.slice(0, MAX_REVIEWS), ...fresh.slice(0, 1)];
  if (queue.length === 0) return console.log("Nothing to do today. Come back tomorrow.");
  startSession(katas, queue);
}

const { help, wanted } = readArgs();
if (help) console.log(HELP);
else learn(wanted);
