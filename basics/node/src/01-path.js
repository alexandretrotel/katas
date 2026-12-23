// API: path.extname · basename · dirname · join · resolve · relative · parse · format
import path from "node:path";

// "photo.min.jpg" → ".jpg"; "Makefile" → ""
export function extension(file) {
  throw new Error("TODO");
}

// "/a/b/photo.jpg" → "photo"
export function nameWithoutExtension(file) {
  throw new Error("TODO");
}

// ("/a/b/index.js", "utils.js") → "/a/b/utils.js"
export function sibling(file, name) {
  throw new Error("TODO");
}

// ("/a/b/app.ts", ".js") → "/a/b/app.js"
export function changeExtension(file, ext) {
  throw new Error("TODO");
}

// ("/a/b", "/a/c/d.js") → "../c/d.js"
export function fromTo(from, to) {
  throw new Error("TODO");
}

// Protects you from "../../etc/passwd": when you resolve `userPath` from `root`,
// is it still inside `root`? (root itself counts as inside)
export function isInside(root, userPath) {
  throw new Error("TODO");
}
