// API: gzip / gunzip (callback → promisify) · createGzip · pipeline
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { promisify } from "node:util";
import zlib from "node:zlib";

// Compresses a text, returns a Buffer.
export async function compress(text: string): Promise<Buffer> {
  throw new Error("TODO");
}

// Decompresses a Buffer, returns the text.
export async function decompress(buffer: Buffer): Promise<string> {
  throw new Error("TODO");
}

// Compresses `file` to `file + ".gz"` with streams, returns the new path.
export async function gzipFile(file: string): Promise<string> {
  throw new Error("TODO");
}
