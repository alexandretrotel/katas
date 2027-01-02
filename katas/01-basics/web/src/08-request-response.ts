// API: new Request · new Response · Response.json · new Headers · headers.get · response.json / text
// fetch uses these objects, and so do the service workers and many servers.

// A POST request with `data` as JSON, and the header "content-type: application/json".
export function jsonRequest(url: string, data: unknown): Request {
  throw new Error("TODO");
}

// The header "authorization: Bearer abc" → "abc". Missing, or not a Bearer → null
export function readToken(headers: Headers): string | null {
  throw new Error("TODO");
}

// A JSON response with this status.
export function jsonResponse(data: unknown, status: number): Response {
  throw new Error("TODO");
}

// The body: a value if the content-type contains "application/json", or else a text.
export function readBody(response: Response): Promise<unknown> {
  throw new Error("TODO");
}

// The same response (body, status, headers) with one more header. Do not change the first one.
export function withHeader(response: Response, name: string, value: string): Response {
  throw new Error("TODO");
}
