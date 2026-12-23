// API: http.createServer · req.method · req.url · res.writeHead · res.end · for await on req
import http from "node:http";

// Reads the whole body of the request and parses it as JSON.
export async function readJson(req) {
  throw new Error("TODO");
}

// Answers with JSON, the right status and the header "content-type: application/json".
export function sendJson(res, status, data) {
  throw new Error("TODO");
}

// A server (do not call listen) that answers:
//   GET /health → 200 { ok: true }
//   POST /echo  → 201 and the JSON it received
//   the rest    → 404 { error: "not found" }
export function createApp() {
  throw new Error("TODO");
}
