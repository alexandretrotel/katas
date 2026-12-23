// API (node:fs/promises): readFile · writeFile · appendFile · mkdir · readdir · stat · access · rm
import fs from "node:fs/promises";
import path from "node:path";

// Reads a JSON file and returns the object.
export async function readJson(file: string): Promise<unknown> {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

// Writes a file. Creates the missing parent folders first.
export async function writeNested(file: string, content: string): Promise<void> {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content);
}

// Adds "line\n" at the end of the file.
export async function appendLine(file: string, line: string): Promise<void> {
  await fs.appendFile(file, `${line}\n`);
}

// true if the path exists, false if not (it must not throw).
export async function exists(file: string): Promise<boolean> {
  try {
    await fs.access(file);
    return true;
  } catch {
    return false;
  }
}

// Size in bytes.
export async function size(file: string): Promise<number> {
  return (await fs.stat(file)).size;
}

// Names of the direct subfolders, sorted (no files).
export async function subfolders(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

// Deletes a folder and everything in it. No error if it does not exist.
export async function removeFolder(dir: string): Promise<void> {
  await fs.rm(dir, { recursive: true, force: true });
}
