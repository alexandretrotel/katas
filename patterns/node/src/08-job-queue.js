// API: EventEmitter (emit, once) · promise.then · array.push / shift
import { EventEmitter, once } from "node:events";

// Runs jobs in the background, at most `concurrency` at the same time.
// Events: "done" (job, result) · "failed" (job, error) · "idle" when everything is finished
export class JobQueue extends EventEmitter {
  waiting = [];
  running = 0;

  constructor(handler, concurrency = 1) {
    super();
    this.handler = handler; // async (job) => result
    this.concurrency = concurrency;
  }

  // Adds a job, then starts what we can start.
  push(job) {
    throw new Error("TODO");
  }

  // While there is a free place and a waiting job: take the first job and call runJob
  // (without await: the jobs run at the same time).
  startJobs() {
    throw new Error("TODO");
  }

  // Counts the job in `running`, calls the handler, then emits "done" or "failed".
  // At the end: free the place, start the next jobs, and emit "idle" if nothing is running.
  async runJob(job) {
    throw new Error("TODO");
  }

  // Waits until everything is finished. Returns right away if there is nothing to do.
  async drain() {
    throw new Error("TODO");
  }
}
