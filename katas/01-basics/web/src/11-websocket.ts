// API: new WebSocket(url) · "open" · "message" · "close" · "error" · socket.send · socket.close · event.data
// The connection stays open, and both sides can send messages at any time.

// Connects. Resolves with the socket when it is open, and rejects if the connection fails.
export function connect(url: string): Promise<WebSocket> {
  throw new Error("TODO");
}

// Sends `data` as JSON, and resolves with the next message, which is JSON too.
export function ask(socket: WebSocket, data: unknown): Promise<unknown> {
  throw new Error("TODO");
}

// Calls fn with the text of each message. Returns a function that stops, without closing the socket.
export function onMessage(socket: WebSocket, fn: (text: string) => void): () => void {
  throw new Error("TODO");
}

// Closes with the code 1000 (a normal end). Resolves with the code when it is really closed.
export function hangUp(socket: WebSocket): Promise<number> {
  throw new Error("TODO");
}
