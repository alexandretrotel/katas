// API: new URL · URL.canParse · url.searchParams (get, getAll, set) · fileURLToPath · pathToFileURL
import { fileURLToPath, pathToFileURL } from "node:url";

// ("https://x.dev/?page=2", "page") → "2"; null if it is missing
export function getParam(url: string, name: string): string | null {
  throw new Error("TODO");
}

// ("https://x.dev/?tag=a&tag=b", "tag") → ["a", "b"]
export function getAllParams(url: string, name: string): string[] {
  throw new Error("TODO");
}

// ("https://x.dev/s", { q: "a b", page: 2 }) → "https://x.dev/s?q=a+b&page=2"
export function withParams(url: string, params: Record<string, string | number>): string {
  throw new Error("TODO");
}

// ("../b", "https://x.dev/docs/a/") → "https://x.dev/docs/b"
export function resolveLink(link: string, base: string): string {
  throw new Error("TODO");
}

// true if the string is a valid absolute URL (without try/catch).
export function isUrl(text: string): boolean {
  throw new Error("TODO");
}

// "file:///a/my%20app.js" → "/a/my app.js"
export function toPath(fileUrl: string): string {
  throw new Error("TODO");
}

// "/a/my app.js" → "file:///a/my%20app.js"
export function toFileUrl(file: string): string {
  throw new Error("TODO");
}
