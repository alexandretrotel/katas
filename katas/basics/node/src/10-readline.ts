// API: readline.createInterface({ input }) + for await · createReadStream
import type { Readable } from "node:stream";
import { createReadStream } from "node:fs";
import readline from "node:readline";

// All the lines of a Readable, in an array.
export async function readLines(input: Readable): Promise<string[]> {
  throw new Error("TODO");
}

// Like `grep -n`: ["2: an error", ...] for the lines that contain `word`.
// Read the file line by line, not all at once.
export async function grep(file: string, word: string): Promise<string[]> {
  throw new Error("TODO");
}
