#!/usr/bin/env node
import { program } from "commander";

import { FOLDERS, findKatas } from "./katas.ts";
import { isDone } from "./progress.ts";
import { startSession } from "./session.ts";

program
  .name("mise run learn")
  .description("Opens the next kata, and runs its tests each time you save.")
  .argument("[kata]", "a level, a folder or one kata: basics, intermediate/react, basics/node/01")
  .action((wanted = "") => {
    const katas = findKatas(wanted);
    const first = katas.find((kata) => !isDone(kata)) ?? katas[0];
    if (!first)
      return program.error(
        `No kata starts with "${wanted}". Try: ${Object.keys(FOLDERS).join(", ")}`,
      );
    if (!process.stdin.isTTY) return program.error("Run this in a terminal.");
    startSession(katas, first);
  })
  .parse();
