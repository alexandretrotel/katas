import fs from "node:fs";
import path from "node:path";
import { styleText } from "node:util";
import { type Kata, readHint } from "./katas.ts";
import type { Progress } from "./progress.ts";
import { type Result, runKata } from "./run.ts";
import * as screen from "./screen.ts";

export type SessionOptions = {
  root: string;
  katas: Kata[];
  progress: Progress;
  // The kata after or before this one, if there is one.
  next: (kata: Kata) => Kata | undefined;
  previous: (kata: Kata) => Kata | undefined;
  // Prepares a kata before we show it. If it throws, we stay on the same kata.
  enter: (kata: Kata) => void;
};

// Shows one kata at a time, and runs its tests again each time you save.
export class Session {
  options: SessionOptions;
  kata: Kata;
  view: "tests" | "hint" | "list" | "confirm" | "solution" = "tests";
  result: Result | null = null; // null while the tests are running
  notice = "";
  running: AbortController | undefined;
  watcher: fs.FSWatcher | undefined;
  timer: NodeJS.Timeout | undefined;
  quit: () => void = () => {};

  constructor(first: Kata, options: SessionOptions) {
    this.kata = first;
    this.options = options;
  }

  async start(): Promise<void> {
    const closed = new Promise<void>((resolve) => (this.quit = resolve));
    process.stdin.setRawMode(true).setEncoding("utf8").resume();
    process.stdin.on("data", (key: string) => this.press(key));
    // When the terminal closes, the tests must stop too.
    for (const signal of ["SIGHUP", "SIGTERM"]) process.once(signal, () => this.quit());
    this.show(this.kata);
    await closed;
    this.running?.abort();
    this.watcher?.close();
    clearTimeout(this.timer);
    process.stdin.setRawMode(false).pause();
    process.stdout.write("\n");
  }

  show(kata: Kata): void {
    clearTimeout(this.timer);
    this.kata = kata;
    this.notice = "";
    this.view = "tests";
    this.watch();
    this.run();
  }

  // Watch the folder and not the file: many editors replace the file when they save.
  // In Rust, an error in another file also stops this kata, so any change counts.
  watch(): void {
    this.watcher?.close();
    this.watcher = fs.watch(path.join(this.options.root, path.dirname(this.kata.file)), () => {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.view = "tests";
        this.notice = "";
        this.run();
      }, 100);
    });
  }

  async run(): Promise<void> {
    this.running?.abort();
    const running = new AbortController();
    this.running = running;
    this.result = null;
    this.draw();
    const result = await runKata(this.kata, running.signal);
    if (running.signal.aborted) return; // a newer run has started
    this.result = result;
    if (screen.isPassed(result)) this.options.progress.markDone(this.kata.id);
    this.draw();
  }

  press(key: string): void {
    if (key === "q" || key === "\u0003") return this.quit();
    if (this.view === "confirm") {
      if (key === "y") this.options.progress.markSolutionSeen(this.kata.id);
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
      void this.run();
    }
    if (key === "n") {
      const done = this.options.progress.isDone(this.kata.id);
      return this.move(this.options.next(this.kata), done ? "Nothing left to do here. Well done!" : "This is the last one.");
    }
    if (key === "p") return this.move(this.options.previous(this.kata), "This is the first one.");
  }

  move(kata: Kata | undefined, noKata: string): void {
    this.notice = noKata;
    try {
      if (kata) {
        this.options.enter(kata);
        return this.show(kata);
      }
    } catch (error) {
      this.notice = (error as Error).message;
    }
    this.view = "tests";
    this.draw();
  }

  body(): string {
    const { root, katas, progress } = this.options;
    const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");
    if (this.view === "hint") return `${styleText("bold", this.kata.file)}\n\n${readHint(read(this.kata.file))}`;
    if (this.view === "list") return screen.list(katas, progress, this.kata);
    if (this.view === "solution") return `${styleText("bold", this.kata.solution)}\n\n${read(this.kata.solution)}`;
    if (this.view === "confirm") return "Show the solution? You will see this kata again in the review.";
    if (!this.result) return `${styleText("bold", this.kata.file)}\n\n  Running the tests...`;
    return screen.results(this.kata, this.result);
  }

  draw(): void {
    const parts = [screen.header(this.options.katas, this.options.progress), this.body()];
    if (this.view === "tests" && this.result && screen.isPassed(this.result)) {
      parts.push(styleText("green", "Done! Read your code again, then press n for the next kata."));
    }
    if (this.notice) parts.push(this.notice);
    parts.push(
      this.view === "confirm"
        ? screen.keys({ y: "yes", "any key": "no" })
        : screen.keys({ n: "next", p: "previous", h: "hint", s: "solution", l: "list", r: "run again", q: "quit" }),
    );
    process.stdout.write(`\x1b[2J\x1b[3J\x1b[H${parts.join("\n\n")}\n`);
  }
}
