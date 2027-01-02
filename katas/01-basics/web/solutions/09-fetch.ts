// API: fetch · response.ok · response.status · method, headers, body · AbortSignal.timeout · response.body

// Gets JSON. Trap: fetch does not throw on a 404 or a 500.
// If the status is not 2xx, throws an Error with the message "HTTP 404" (the status).
export async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

// Sends `data` as JSON with POST (and its content-type). Returns the status.
export async function postJson(url: string, data: unknown): Promise<number> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.status;
}

// The text of the answer, or null if it takes more than `ms`. Any other error is thrown.
export async function getInTime(url: string, ms: number): Promise<string | null> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(ms) });
    return await response.text();
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") return null;
    throw error;
  }
}

// Reads the body piece by piece. Calls onProgress with the number of bytes received so far.
// Returns the total.
export async function download(url: string, onProgress: (bytes: number) => void): Promise<number> {
  const response = await fetch(url);
  let total = 0;
  for await (const chunk of response.body ?? []) {
    total += chunk.length;
    onProgress(total);
  }
  return total;
}
