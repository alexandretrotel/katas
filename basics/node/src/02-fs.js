// API (node:fs/promises): readFile · writeFile · appendFile · mkdir · readdir · stat · access · rm
import fs from "node:fs/promises";
import path from "node:path";

// Reads a JSON file and returns the object.
export async function readJson(file) {
  throw new Error("TODO");
}

// Writes a file. Creates the missing parent folders first.
export async function writeNested(file, content) {
  throw new Error("TODO");
}

// Adds "line\n" at the end of the file.
export async function appendLine(file, line) {
  throw new Error("TODO");
}

// true if the path exists, false if not (it must not throw).
export async function exists(file) {
  throw new Error("TODO");
}

// Size in bytes.
export async function size(file) {
  throw new Error("TODO");
}

// Names of the direct subfolders, sorted (no files).
export async function subfolders(dir) {
  throw new Error("TODO");
}

// Deletes a folder and everything in it. No error if it does not exist.
export async function removeFolder(dir) {
  throw new Error("TODO");
}
