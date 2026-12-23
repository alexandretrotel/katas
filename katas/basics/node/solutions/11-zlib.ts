// API: gzip / gunzip (callback → promisify) · createGzip · pipeline
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { promisify } from "node:util";
import zlib from "node:zlib";

// Compresses a text, returns a Buffer.
export async function compress(text: string): Promise<Buffer> {
  return promisify(zlib.gzip)(text);
}

// Decompresses a Buffer, returns the text.
export async function decompress(buffer: Buffer): Promise<string> {
  return (await promisify(zlib.gunzip)(buffer)).toString();
}

// Compresses `file` to `file + ".gz"` with streams, returns the new path.
export async function gzipFile(file: string): Promise<string> {
  const output = `${file}.gz`;
  await pipeline(createReadStream(file), zlib.createGzip(), createWriteStream(output));
  return output;
}
