import { spawn } from "node:child_process";
import os from "node:os";
import type { Readable } from "node:stream";

import type { WebSocket } from "ws";

import { ROOT } from "../cli/katas.ts";

const LOW_PRIORITY = 10;

const SERVERS: Record<string, [command: string, ...args: string[]]> = {
  typescript: ["node_modules/.bin/tsc", "--lsp", "--stdio"],
  rust: ["rust-analyzer"],
};

export const hasServer = (language: string) => Object.hasOwn(SERVERS, language);

async function* readMessages(output: Readable): AsyncGenerator<string> {
  let buffer = Buffer.alloc(0);
  for await (const chunk of output) {
    buffer = Buffer.concat([buffer, chunk]);
    while (true) {
      const headerEnd = buffer.indexOf("\r\n\r\n");
      const length = /Content-Length: (\d+)/i.exec(buffer.toString("latin1", 0, headerEnd))?.[1];
      if (headerEnd === -1 || !length) break;
      const start = headerEnd + 4;
      const end = start + Number(length);
      if (buffer.length < end) break;
      yield buffer.toString("utf8", start, end);
      buffer = buffer.subarray(end);
    }
  }
}

export async function connect(socket: WebSocket, language: string): Promise<void> {
  const [command, ...args] = SERVERS[language]!;
  const server = spawn(command, args, { cwd: ROOT, stdio: ["pipe", "pipe", "inherit"] });
  server.on("error", () => socket.close());
  if (server.pid) os.setPriority(server.pid, LOW_PRIORITY);
  server.on("exit", () => socket.close());
  server.stdin.on("error", () => {});
  socket.on("close", () => server.kill());
  socket.on("message", (data) => {
    const message = data.toString();
    server.stdin.write(`Content-Length: ${Buffer.byteLength(message)}\r\n\r\n${message}`);
  });
  for await (const message of readMessages(server.stdout)) socket.send(message);
}
