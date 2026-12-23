// API: EventEmitter (emit, once) · promise.then · array.push / shift
import { EventEmitter, once } from "node:events";

// Runs jobs in the background, at most `concurrency` at the same time.
// Events: "done" (job, result) · "failed" (job, error) · "idle" when everything is finished
type Events<J, R> = { done: [job: J, result: R]; failed: [job: J, error: unknown]; idle: [] };

export class JobQueue<J, R> extends EventEmitter<Events<J, R>> {
  handler: (job: J) => Promise<R>;
  concurrency: number;
  waiting: J[] = [];
  running = 0;

  constructor(handler: (job: J) => Promise<R>, concurrency = 1) {
    super();
    this.handler = handler; // async (job) => result
    this.concurrency = concurrency;
  }

  // Adds a job, then starts what we can start.
  push(job: J): void {
    this.waiting.push(job);
    this.startJobs();
  }

  // While there is a free place and a waiting job: take the first job and call runJob
  // (without await: the jobs run at the same time).
  startJobs(): void {
    while (this.running < this.concurrency) {
      const job = this.waiting.shift();
      if (job === undefined) return;
      this.runJob(job);
    }
  }

  // Counts the job in `running`, calls the handler, then emits "done" or "failed".
  // At the end: free the place, start the next jobs, and emit "idle" if nothing is running.
  async runJob(job: J): Promise<void> {
    this.running++;
    try {
      this.emit("done", job, await this.handler(job));
    } catch (error) {
      this.emit("failed", job, error);
    }
    this.running--;
    this.startJobs();
    if (this.running === 0) this.emit("idle");
  }

  // Waits until everything is finished. Returns right away if there is nothing to do.
  async drain(): Promise<void> {
    if (this.running > 0) await once(this, "idle");
  }
}
