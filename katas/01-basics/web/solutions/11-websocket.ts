// API: new WebSocket(url) · "open" · "message" · "close" · "error" · socket.send · socket.close · event.data
// The connection stays open, and both sides can send messages at any time.

// Connects. Resolves with the socket when it is open, and rejects if the connection fails.
export function connect(url: string): Promise<WebSocket> {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(url);
    socket.addEventListener("open", () => resolve(socket), { once: true });
    socket.addEventListener("error", () => reject(new Error("No connection")), { once: true });
  });
}

// Sends `data` as JSON, and resolves with the next message, which is JSON too.
export function ask(socket: WebSocket, data: unknown): Promise<unknown> {
  return new Promise((resolve) => {
    socket.addEventListener("message", (event) => resolve(JSON.parse(event.data)), { once: true });
    socket.send(JSON.stringify(data));
  });
}

// Calls fn with the text of each message. Returns a function that stops, without closing the socket.
export function onMessage(socket: WebSocket, fn: (text: string) => void): () => void {
  const listener = (event: MessageEvent<string>) => fn(event.data);
  socket.addEventListener("message", listener);
  return () => socket.removeEventListener("message", listener);
}

// Closes with the code 1000 (a normal end). Resolves with the code when it is really closed.
export function hangUp(socket: WebSocket): Promise<number> {
  return new Promise((resolve) => {
    socket.addEventListener("close", (event) => resolve(event.code), { once: true });
    socket.close(1000);
  });
}
