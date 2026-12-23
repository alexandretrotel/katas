// API: async function* and yield · readline.createInterface({ input }) · for await · pipeline · createWriteStream
// The file can be bigger than the memory: always work line by line.
import { createReadStream, createWriteStream } from "node:fs";
import readline from "node:readline";
import type { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

type Row = Record<string, string>;

// Reads a CSV from a Readable. The first line has the names of the columns.
// "name,age\nAnn,30" gives { name: "Ann", age: "30" }. (No quotes to handle.)
export async function* readCsv(input: Readable): AsyncGenerator<Row> {
  let columns: string[] | undefined;
  for await (const line of readline.createInterface({ input })) {
    const values = line.split(",");
    if (columns) yield Object.fromEntries(columns.map((column, i) => [column, values[i] ?? ""]));
    else columns = values;
  }
}

// Sum of one column. `rows` is an async iterable, like the result of readCsv.
export async function sumColumn(rows: AsyncIterable<Row>, column: string): Promise<number> {
  let total = 0;
  for await (const row of rows) total += Number(row[column]);
  return total;
}

// given
async function* toJsonLines(rows: AsyncIterable<Row>): AsyncGenerator<string> {
  for await (const row of rows) yield `${JSON.stringify(row)}\n`;
}

// Turns the CSV file `from` into the file `to`, with one JSON object per line.
// Use pipeline with: readCsv(...), toJsonLines, and a write stream.
export async function csvToJsonLines(from: string, to: string): Promise<void> {
  await pipeline(readCsv(createReadStream(from)), toJsonLines, createWriteStream(to));
}
