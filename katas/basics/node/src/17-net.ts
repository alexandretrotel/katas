// API: net.createServer · net.connect · socket.pipe · socket.end · for await on a socket
import net from "node:net";

// A TCP server (do not call listen) that sends back everything it receives.
export function createEchoServer(): net.Server {
  throw new Error("TODO");
}

// Connects to localhost:port, sends `message`, closes its side,
// then returns the whole answer.
export async function send(port: number, message: string): Promise<string> {
  throw new Error("TODO");
}
