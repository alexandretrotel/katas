// Article: Modules
// Write the heart of require again: resolve, cache, wrap, run.
import fs from "node:fs";
import path from "node:path";

type Module = { exports: unknown };

// "./user" can be user, user.js, user.json or user/index.js: returns the
// first one that is a file (fs.statSync with throwIfNoEntry: false).
// If there is none, throws Error("Cannot find module").
export function resolveFile(file: string): string {
  throw new Error("TODO");
}

// Loads a CommonJS module from an absolute path and returns module.exports.
//  1. resolve the file; if it is in `cache` (a Map), return its exports
//  2. create module = { exports: {} } and put it in the cache BEFORE you run it (cycles!)
//  3. a .json file is parsed; a .js file runs with
//     new Function("exports", "require", "module", "__filename", "__dirname", code)
//     where require(id) calls load again with a path relative to __dirname
export function load(file: string, cache = new Map<string, Module>()): unknown {
  throw new Error("TODO");
}
