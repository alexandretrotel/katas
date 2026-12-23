import fs from "node:fs";
import path from "node:path";

import { type Kata, ROOT } from "./katas.ts";

const FILE = path.join(ROOT, ".progress");
const done = new Set(fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").split("\n") : []);

export const isDone = ({ id }: Kata) => done.has(id);

export function markDone(kata: Kata): void {
  if (isDone(kata)) return;
  done.add(kata.id);
  fs.appendFileSync(FILE, `${kata.id}\n`);
}
