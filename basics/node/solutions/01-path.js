// API: path.extname · basename · dirname · join · resolve · relative · parse · format
import path from "node:path";

// "photo.min.jpg" → ".jpg"; "Makefile" → ""
export function extension(file) {
  return path.extname(file);
}

// "/a/b/photo.jpg" → "photo"
export function nameWithoutExtension(file) {
  return path.basename(file, path.extname(file));
}

// ("/a/b/index.js", "utils.js") → "/a/b/utils.js"
export function sibling(file, name) {
  return path.join(path.dirname(file), name);
}

// ("/a/b/app.ts", ".js") → "/a/b/app.js"
export function changeExtension(file, ext) {
  const { dir, name } = path.parse(file);
  return path.format({ dir, name, ext });
}

// ("/a/b", "/a/c/d.js") → "../c/d.js"
export function fromTo(from, to) {
  return path.relative(from, to);
}

// Protects you from "../../etc/passwd": when you resolve `userPath` from `root`,
// is it still inside `root`? (root itself counts as inside)
export function isInside(root, userPath) {
  const base = path.resolve(root);
  const target = path.resolve(base, userPath);
  return target === base || target.startsWith(base + path.sep);
}
