import { createHash } from "node:crypto";
import { once } from "node:events";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { Duplex } from "node:stream";

const WEBSOCKET_ID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

export async function startEchoServer(): Promise<{ url: string; stop: () => void }> {
  const server = http.createServer();
  const sockets = new Set<Duplex>();
  server.on("upgrade", (req, socket) => {
    sockets.add(socket);
    const key = `${req.headers["sec-websocket-key"]}${WEBSOCKET_ID}`;
    const accept = createHash("sha1").update(key).digest("base64");
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`,
    );
    let buffer = Buffer.alloc(0);
    socket.on("error", () => {});
    socket.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      while (buffer.length >= 2) {
        const size = buffer.readUInt8(1) & 127;
        if (buffer.length < 6 + size) return;
        const first = buffer.readUInt8(0);
        const mask = buffer.subarray(2, 6);
        const data = buffer.subarray(6, 6 + size).map((byte, i) => byte ^ mask.readUInt8(i % 4));
        buffer = buffer.subarray(6 + size);
        socket.write(Buffer.concat([Buffer.from([first, size]), data]));
        if ((first & 15) === 8) socket.end();
      }
    });
  });
  await once(server.listen(0, "127.0.0.1"), "listening");
  const { port } = server.address() as AddressInfo;
  const stop = () => {
    server.close();
    for (const socket of sockets) socket.destroy();
  };
  return { url: `ws://127.0.0.1:${port}`, stop };
}
