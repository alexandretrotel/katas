import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";
import { readHint } from "./katas.js";
import { runKata } from "./run.js";
import * as screen from "./screen.js";

// Shows one kata at a time, and runs its tests again each time you save.
export class Session {
  // `next(kata)` and `previous(kata)` return a kata, or undefined.
  // `enter(kata)` prepares a kata before we show it. If it throws, we stay on the same kata.
  constructor({ root, katas, progress, next, previous, enter, input = process.stdin, output = process.stdout }) {
    Object.assign(this, { root, katas, progress, next, previous, enter, input, output });
    this.view = "tests"; // tests, hint, list, confirm or solution
    this.result = null; // null while the tests are running
  }

  async start(kata) {
    this.input.setRawMode(true);
    this.input.setEncoding("utf8");
    this.input.on("data", (key) => this.press(key));
    this.input.resume();
    // When the terminal closes, the tests must stop too.
    for (const signal of ["SIGHUP", "SIGTERM"]) process.once(signal, () => this.quit());
    this.show(kata);
    await new Promise((resolve) => (this.quit = resolve));
    this.running?.abort();
    this.watcher?.close();
    clearTimeout(this.timer);
    this.input.setRawMode(false);
    this.input.pause();
    this.output.write("\n");
  }

  show(kata) {
    clearTimeout(this.timer);
    this.kata = kata;
    this.notice = "";
    this.view = "tests";
    this.watch();
    this.run();
  }

  // Watch the folder and not the file: many editors replace the file when they save.
  // In Rust, an error in another file also stops this kata, so any change counts.
  watch() {
    this.watcher?.close();
    this.watcher = fs.watch(path.join(this.root, path.dirname(this.kata.file)), () => {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.view = "tests";
        this.notice = "";
        this.run();
      }, 100);
    });
  }

  async run() {
    this.running?.abort();
    const running = new AbortController();
    this.running = running;
    this.result = null;
    this.draw();
    const result = await runKata(this.kata, running.signal);
    if (running.signal.aborted) return; // a newer run has started
    this.result = result;
    if (screen.isPassed(result)) this.progress.markDone(this.kata.id);
    this.draw();
  }

  press(key) {
    if (key === "q" || key === "\u0003") return this.quit();
    if (this.view === "confirm") {
      if (key === "y") this.progress.markSolutionSeen(this.kata.id);
      this.view = key === "y" ? "solution" : "tests";
      return this.draw();
    }
    if (key === "h" || key === "l") {
      const view = key === "h" ? "hint" : "list";
      this.view = this.view === view ? "tests" : view;
      return this.draw();
    }
    if (key === "s") {
      this.view = this.view === "solution" ? "tests" : "confirm";
      return this.draw();
    }
    if (key === "r") {
      this.view = "tests";
      return this.run();
    }
    if (key === "n") {
      const done = this.progress.isDone(this.kata.id);
      return this.move(this.next(this.kata), done ? "Nothing left to do here. Well done!" : "This is the last one.");
    }
    if (key === "p") return this.move(this.previous(this.kata), "This is the first one.");
  }

  move(kata, noKata) {
    this.notice = noKata;
    try {
      if (kata) {
        this.enter(kata);
        return this.show(kata);
      }
    } catch (error) {
      this.notice = error.message;
    }
    this.view = "tests";
    this.draw();
  }

  body() {
    const read = (file) => fs.readFileSync(path.join(this.root, file), "utf8");
    if (this.view === "hint") return `${styleText("bold", this.kata.file)}\n\n${readHint(read(this.kata.file))}`;
    if (this.view === "list") return screen.list(this.katas, this.progress, this.kata);
    if (this.view === "solution") return `${styleText("bold", this.kata.solution)}\n\n${read(this.kata.solution)}`;
    if (this.view === "confirm") return "Show the solution? You will see this kata again in the review.";
    if (!this.result) return `${styleText("bold", this.kata.file)}\n\n  Running the tests...`;
    return screen.results(this.kata, this.result);
  }

  draw() {
    const parts = [screen.header(this.katas, this.progress), this.body()];
    if (this.view === "tests" && this.result && screen.isPassed(this.result)) {
      parts.push(styleText("green", "Done! Read your code again, then press n for the next kata."));
    }
    if (this.notice) parts.push(this.notice);
    parts.push(
      this.view === "confirm"
        ? screen.keys({ y: "yes", "any key": "no" })
        : screen.keys({ n: "next", p: "previous", h: "hint", s: "solution", l: "list", r: "run again", q: "quit" }),
    );
    this.output.write(`\x1b[2J\x1b[3J\x1b[H${parts.join("\n\n")}\n`);
  }
}
