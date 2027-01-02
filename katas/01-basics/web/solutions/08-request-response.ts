// API: new Request · new Response · Response.json · new Headers · headers.get · response.json / text
// fetch uses these objects, and so do the service workers and many servers.

// A POST request with `data` as JSON, and the header "content-type: application/json".
export function jsonRequest(url: string, data: unknown): Request {
  return new Request(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
}

// The header "authorization: Bearer abc" → "abc". Missing, or not a Bearer → null
export function readToken(headers: Headers): string | null {
  const [type, token] = headers.get("authorization")?.split(" ") ?? [];
  return type === "Bearer" && token ? token : null;
}

// A JSON response with this status.
export function jsonResponse(data: unknown, status: number): Response {
  return Response.json(data, { status });
}

// The body: a value if the content-type contains "application/json", or else a text.
export function readBody(response: Response): Promise<unknown> {
  const isJson = response.headers.get("content-type")?.includes("application/json");
  return isJson ? response.json() : response.text();
}

// The same response (body, status, headers) with one more header. Do not change the first one.
export function withHeader(response: Response, name: string, value: string): Response {
  const headers = new Headers(response.headers);
  headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
