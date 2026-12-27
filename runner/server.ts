import fs from "node:fs/promises";
import { createServer, type IncomingMessage } from "node:http";
import path from "node:path";
import { text } from "node:stream/consumers";

import { WebSocketServer } from "ws";

import { findKatas, type Kata, ROOT } from "../cli/katas.ts";
import { runTests } from "../cli/tests.ts";
import { formatCode } from "./format.ts";
import { connect, hasServer } from "./language-server.ts";

const PORT = 4010;
const TIME_LIMIT = 60_000;

const katas = new Map(findKatas("").map((kata) => [kata.id, kata]));
let current = new AbortController();
let queue: Promise<unknown> = Promise.resolve();

async function runAnswer(kata: Kata, code: string, signal: AbortSignal) {
  signal.throwIfAborted();
  const file = path.join(ROOT, kata.file);
  const original = await fs.readFile(file);
  try {
    await fs.writeFile(file, code);
    return await runTests(kata, signal);
  } finally {
    await fs.writeFile(file, original);
  }
}

async function answer(request: IncomingMessage) {
  const [, action, id = ""] = /^\/(run|format)\/(.+)$/.exec(request.url ?? "") ?? [];
  const kata = katas.get(decodeURIComponent(id));
  if (!kata || request.method !== "POST" || request.headers.origin) return undefined;
  const code = await text(request);
  if (action === "format") return { code: await formatCode(kata.file, code) };

  current.abort(new Error("Stopped: a newer run took its place."));
  current = new AbortController();
  const limit = AbortSignal.timeout(TIME_LIMIT);
  const signal = AbortSignal.any([current.signal, limit]);
  const run = queue.then(() => runAnswer(kata, code, signal));
  queue = run.catch(() => {});

  const start = performance.now();
  try {
    const tests = await run;
    return { tests, ms: Math.round(performance.now() - start) };
  } catch (error) {
    const message = limit.aborted ? "The run took more than 60 seconds." : (error as Error).message;
    return { error: message, ms: Math.round(performance.now() - start) };
  }
}

const server = createServer(async (request, response) => {
  const send = (status: number, body: object) => {
    response.writeHead(status, { "content-type": "application/json" });
    response.end(JSON.stringify(body));
  };
  try {
    const result = await answer(request);
    send(result ? 200 : 404, result ?? { error: "Not found" });
  } catch (error) {
    send(500, { error: (error as Error).message });
  }
});

const sockets = new WebSocketServer({ noServer: true });
server.on("upgrade", (request, socket, head) => {
  const language = request.url?.replace(/^\/lsp\//, "") ?? "";
  if (!hasServer(language) || request.headers.origin) {
    socket.destroy();
    return;
  }
  sockets.handleUpgrade(request, socket, head, (client) => void connect(client, language));
});

server.listen(PORT, () => console.log(`The runner listens on port ${PORT}`));
