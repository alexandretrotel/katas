import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import type { Kata } from "./katas.ts";

const DAY = 24 * 60 * 60 * 1000;
export const REVIEW_AFTER_DAYS = 3;

type KataProgress = { doneAt?: string; sawSolution?: boolean | undefined; reviewing?: boolean | undefined };

// The content of .progress.json. The keys of `katas` are the ids.
type Data = { current: string | null; katas: Record<string, KataProgress> };

export class Progress {
  path: string;
  data: Data = { current: null, katas: {} };

  constructor(root: string) {
    this.path = path.join(root, ".progress.json");
    if (fs.existsSync(this.path)) this.data = JSON.parse(fs.readFileSync(this.path, "utf8"));
  }

  save(): void {
    // Write next to the file, then rename: a crash cannot leave half a file.
    const temporary = `${this.path}.tmp`;
    fs.writeFileSync(temporary, `${JSON.stringify(this.data, null, 2)}\n`);
    fs.renameSync(temporary, this.path);
  }

  #update(id: string, changes: KataProgress): void {
    this.data.katas[id] = { ...this.data.katas[id], ...changes };
    this.save();
  }

  setCurrent(id: string): void {
    if (this.data.current === id) return;
    this.data.current = id;
    this.save();
  }

  isDone(id: string): boolean {
    const kata = this.data.katas[id];
    return Boolean(kata?.doneAt && !kata.reviewing);
  }

  markDone(id: string, now = new Date()): void {
    if (!this.isDone(id)) this.#update(id, { doneAt: now.toISOString(), reviewing: undefined });
  }

  markSolutionSeen(id: string): void {
    this.#update(id, { sawSolution: true });
  }

  startReview(id: string): void {
    this.#update(id, { reviewing: true, sawSolution: undefined });
  }

  // Reviews already started, then katas done with the solution, then the oldest ones.
  toReview(katas: Kata[], now = Date.now()): Kata[] {
    const rank = ({ reviewing, sawSolution }: KataProgress) => (reviewing ? 0 : sawSolution ? 1 : 2);
    return katas
      .flatMap((kata) => {
        const state = this.data.katas[kata.id];
        const doneAt = Date.parse(state?.doneAt ?? "");
        const isDue = state?.reviewing || now - doneAt >= REVIEW_AFTER_DAYS * DAY;
        return state && isDue ? [{ kata, rank: rank(state), doneAt }] : [];
      })
      .sort((a, b) => a.rank - b.rank || a.doneAt - b.doneAt)
      .map(({ kata }) => kata);
  }
}

const countTodos = (source: string) => source.match(/TODO|todo!\(\)/g)?.length ?? 0;

// Empties a kata again. Your answer must be in git first, so it is never lost.
export function resetKata(root: string, file: string): void {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  if (git("status", "--porcelain", "--", file).trim() !== "") {
    throw new Error(`Commit your answer first, so you do not lose it:\n  git add -A && git commit -m "progress: ${path.parse(file).name}"`);
  }
  // The empty version is the one with the most TODOs. If there are several, take the newest.
  const versions = git("log", "--full-history", "--format=%H", "--", file).trim().split("\n");
  const sources = versions.map((commit) => {
    try {
      return git("show", `${commit}:./${file}`);
    } catch {
      return ""; // the file was deleted in this commit
    }
  });
  const empty = sources.reduce((best, source) => (countTodos(source) > countTodos(best) ? source : best), "");
  if (!empty) throw new Error(`No empty version of ${file} in the git history.`);
  fs.writeFileSync(path.join(root, file), empty);
}
