// API: new URL · URL.canParse · url.searchParams (get, getAll, set) · fileURLToPath · pathToFileURL
import { fileURLToPath, pathToFileURL } from "node:url";

// ("https://x.dev/?page=2", "page") → "2"; null if it is missing
export function getParam(url: string, name: string): string | null {
  return new URL(url).searchParams.get(name);
}

// ("https://x.dev/?tag=a&tag=b", "tag") → ["a", "b"]
export function getAllParams(url: string, name: string): string[] {
  return new URL(url).searchParams.getAll(name);
}

// ("https://x.dev/s", { q: "a b", page: 2 }) → "https://x.dev/s?q=a+b&page=2"
export function withParams(url: string, params: Record<string, string | number>): string {
  const result = new URL(url);
  for (const [key, value] of Object.entries(params)) result.searchParams.set(key, String(value));
  return result.href;
}

// ("../b", "https://x.dev/docs/a/") → "https://x.dev/docs/b"
export function resolveLink(link: string, base: string): string {
  return new URL(link, base).href;
}

// true if the string is a valid absolute URL (without try/catch).
export function isUrl(text: string): boolean {
  return URL.canParse(text);
}

// "file:///a/my%20app.js" → "/a/my app.js"
export function toPath(fileUrl: string): string {
  return fileURLToPath(fileUrl);
}

// "/a/my app.js" → "file:///a/my%20app.js"
export function toFileUrl(file: string): string {
  return pathToFileURL(file).href;
}
