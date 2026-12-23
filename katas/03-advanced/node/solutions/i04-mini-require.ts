// Article: Modules
// Write the heart of require again: resolve, cache, wrap, run.
import fs from "node:fs";
import path from "node:path";

type Module = { exports: unknown };

// "./user" can be user, user.js, user.json or user/index.js: returns the
// first one that is a file (fs.statSync with throwIfNoEntry: false).
// If there is none, throws Error("Cannot find module").
export function resolveFile(file: string): string {
  const candidates = [file, `${file}.js`, `${file}.json`, path.join(file, "index.js")];
  const found = candidates.find((c) => fs.statSync(c, { throwIfNoEntry: false })?.isFile());
  if (!found) throw new Error("Cannot find module");
  return found;
}

// Loads a CommonJS module from an absolute path and returns module.exports.
//  1. resolve the file; if it is in `cache` (a Map), return its exports
//  2. create module = { exports: {} } and put it in the cache BEFORE you run it (cycles!)
//  3. a .json file is parsed; a .js file runs with
//     new Function("exports", "require", "module", "__filename", "__dirname", code)
//     where require(id) calls load again with a path relative to __dirname
export function load(file: string, cache = new Map<string, Module>()): unknown {
  const filename = resolveFile(file);
  const cached = cache.get(filename);
  if (cached) return cached.exports;
  const module: Module = { exports: {} };
  cache.set(filename, module);
  const code = fs.readFileSync(filename, "utf8");
  if (filename.endsWith(".json")) {
    module.exports = JSON.parse(code);
  } else {
    const dirname = path.dirname(filename);
    const require = (id: string) => load(path.join(dirname, id), cache);
    const wrapper = new Function("exports", "require", "module", "__filename", "__dirname", code);
    wrapper(module.exports, require, module, filename, dirname);
  }
  return module.exports;
}
