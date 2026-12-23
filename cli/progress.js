import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const DAY = 24 * 60 * 60 * 1000;
export const REVIEW_AFTER_DAYS = 3;

// .progress.json: { current, katas: { [id]: { doneAt, sawSolution, reviewing } } }
export class Progress {
  constructor(root) {
    this.path = path.join(root, ".progress.json");
    this.data = { current: null, katas: {} };
    if (fs.existsSync(this.path)) this.data = JSON.parse(fs.readFileSync(this.path, "utf8"));
  }

  save() {
    // Write next to the file, then rename: a crash cannot leave half a file.
    const temporary = `${this.path}.tmp`;
    fs.writeFileSync(temporary, `${JSON.stringify(this.data, null, 2)}\n`);
    fs.renameSync(temporary, this.path);
  }

  #update(id, changes) {
    this.data.katas[id] = { ...this.data.katas[id], ...changes };
    this.save();
  }

  setCurrent(id) {
    if (this.data.current === id) return;
    this.data.current = id;
    this.save();
  }

  isDone(id) {
    const kata = this.data.katas[id];
    return Boolean(kata?.doneAt && !kata.reviewing);
  }

  markDone(id, now = new Date()) {
    if (!this.isDone(id)) this.#update(id, { doneAt: now.toISOString(), reviewing: undefined });
  }

  markSolutionSeen(id) {
    this.#update(id, { sawSolution: true });
  }

  startReview(id) {
    this.#update(id, { reviewing: true, sawSolution: undefined });
  }

  // Reviews already started, then katas done with the solution, then the oldest ones.
  toReview(katas, now = Date.now()) {
    const rank = ({ reviewing, sawSolution }) => (reviewing ? 0 : sawSolution ? 1 : 2);
    return katas
      .filter(({ id }) => {
        const kata = this.data.katas[id];
        return kata?.reviewing || (kata?.doneAt && now - Date.parse(kata.doneAt) >= REVIEW_AFTER_DAYS * DAY);
      })
      .sort((a, b) => {
        const [x, y] = [this.data.katas[a.id], this.data.katas[b.id]];
        return rank(x) - rank(y) || Date.parse(x.doneAt) - Date.parse(y.doneAt);
      });
  }
}

const countTodos = (source) => source.match(/TODO|todo!\(\)/g)?.length ?? 0;

// Empties a kata again. Your answer must be in git first, so it is never lost.
export function resetKata(root, file) {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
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
