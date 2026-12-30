import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { type Kata, ROOT } from "./katas.ts";

const FILE = path.join(ROOT, ".progress");
const STASH = path.join(ROOT, ".review");
const DAYS = [1, 3, 7, 14, 30];
const DAY = 86_400_000;

const dateIn = (days: number) => new Date(Date.now() + days * DAY).toLocaleDateString("sv-SE");
const lines = fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").split("\n") : [];
const entries = new Map(
  lines.filter(Boolean).map((line) => {
    const [id = "", step = "0", due = ""] = line.split(" ");
    return [id, { step: Number(step), due }];
  }),
);

export const isDone = ({ id }: Kata) => entries.has(id);
export const dueOf = ({ id }: Kata) => entries.get(id)?.due ?? "";
export const isDue = (kata: Kata) => isDone(kata) && dueOf(kata) <= dateIn(0);

export function record(kata: Kata, helped: boolean): string {
  const entry = entries.get(kata.id);
  const step = entry ? Math.min(entry.step + (helped ? 0 : 1), DAYS.length - 1) : 0;
  const due = dateIn(DAYS[step] ?? 1);
  entries.set(kata.id, { step, due });
  const text = [...entries].map(([id, entry]) => `${id} ${entry.step} ${entry.due}\n`);
  fs.writeFileSync(FILE, text.join(""));
  return due;
}

const git = (...args: string[]) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });

export function stash({ file }: Kata): void {
  const added = git("log", "--no-renames", "--diff-filter=A", "--format=%H", "-1", "--", file);
  const blank = git("show", `${added.trim()}:${file}`);
  fs.mkdirSync(path.dirname(path.join(STASH, file)), { recursive: true });
  fs.copyFileSync(path.join(ROOT, file), path.join(STASH, file));
  fs.writeFileSync(path.join(ROOT, file), blank);
}

export function restore(): void {
  if (!fs.existsSync(STASH)) return;
  for (const file of fs.readdirSync(STASH, { recursive: true, encoding: "utf8" }))
    if (fs.statSync(path.join(STASH, file)).isFile())
      fs.renameSync(path.join(STASH, file), path.join(ROOT, file));
  fs.rmSync(STASH, { recursive: true });
}
