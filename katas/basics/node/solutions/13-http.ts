// API: http.createServer · req.method · req.url · res.writeHead · res.end · for await on req
import http from "node:http";

// Reads the whole body of the request and parses it as JSON.
export async function readJson(req: http.IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString());
}

// Answers with JSON, the right status and the header "content-type: application/json".
export function sendJson(res: http.ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

// A server (do not call listen) that answers:
//   GET /health → 200 { ok: true }
//   POST /echo  → 201 and the JSON it received
//   the rest    → 404 { error: "not found" }
export function createApp(): http.Server {
  return http.createServer(async (req, res) => {
    if (req.method === "GET" && req.url === "/health") return sendJson(res, 200, { ok: true });
    if (req.method === "POST" && req.url === "/echo")
      return sendJson(res, 201, await readJson(req));
    sendJson(res, 404, { error: "not found" });
  });
}
