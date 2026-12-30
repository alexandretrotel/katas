#!/usr/bin/env node
import { program } from "commander";

import { FOLDERS, findKatas } from "./katas.ts";
import { dueOf, isDone, isDue, restore } from "./progress.ts";
import { startSession } from "./session.ts";

const MAX_REVIEWS = 3;

program
  .name("mise run learn")
  .description("Plans a session: the katas to review, then one new kata.")
  .argument("[kata]", "a level, a folder or one kata: basics, intermediate/react, basics/node/01")
  .action((wanted = "") => {
    const katas = findKatas(wanted);
    if (katas.length === 0)
      return program.error(`No kata matches "${wanted}". Try: ${Object.keys(FOLDERS).join(", ")}`);
    if (!process.stdin.isTTY) return program.error("Run this in a terminal.");
    restore();
    const reviews = katas.filter(isDue).sort((a, b) => dueOf(a).localeCompare(dueOf(b)));
    const fresh = katas.filter((kata) => !isDone(kata));
    const queue = [...reviews.slice(0, MAX_REVIEWS), ...fresh.slice(0, 1)];
    if (queue.length === 0) return console.log("Nothing to do today. Come back tomorrow.");
    startSession(katas, queue);
  })
  .parse();
