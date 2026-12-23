// API: net.createServer · net.connect · socket.pipe · socket.end · for await on a socket
import net from "node:net";

// A TCP server (do not call listen) that sends back everything it receives.
export function createEchoServer(): net.Server {
  return net.createServer((socket) => socket.pipe(socket));
}

// Connects to localhost:port, sends `message`, closes its side,
// then returns the whole answer.
export async function send(port: number, message: string): Promise<string> {
  const socket = net.connect(port, "127.0.0.1");
  socket.end(message);
  let answer = "";
  for await (const chunk of socket.setEncoding("utf8")) answer += chunk;
  return answer;
}
