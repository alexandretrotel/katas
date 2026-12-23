// API (node:fs/promises): readFile · writeFile · appendFile · mkdir · readdir · stat · access · rm
import fs from "node:fs/promises";
import path from "node:path";

// Reads a JSON file and returns the object.
export async function readJson(file: string): Promise<unknown> {
  throw new Error("TODO");
}

// Writes a file. Creates the missing parent folders first.
export async function writeNested(file: string, content: string): Promise<void> {
  throw new Error("TODO");
}

// Adds "line\n" at the end of the file.
export async function appendLine(file: string, line: string): Promise<void> {
  throw new Error("TODO");
}

// true if the path exists, false if not (it must not throw).
export async function exists(file: string): Promise<boolean> {
  throw new Error("TODO");
}

// Size in bytes.
export async function size(file: string): Promise<number> {
  throw new Error("TODO");
}

// Names of the direct subfolders, sorted (no files).
export async function subfolders(dir: string): Promise<string[]> {
  throw new Error("TODO");
}

// Deletes a folder and everything in it. No error if it does not exist.
export async function removeFolder(dir: string): Promise<void> {
  throw new Error("TODO");
}
