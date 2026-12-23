// Article: Streams and backpressure
// API: stream.write (true / false) · "drain" · end · writableLength · writableHighWaterMark · writableNeedDrain
import { once } from "node:events";
import type { Writable } from "node:stream";

// { buffered, limit, full }: bytes waiting, the limit, and do we need to wait for "drain"?
export function pressure(stream: Writable): { buffered: number; limit: number; full: boolean } {
  throw new Error("TODO");
}

// Writes all the chunks. When write() returns false, stop until the
// next "drain". Ends the stream and waits for "finish".
export async function writeAll(stream: Writable, chunks: (string | Buffer)[]): Promise<void> {
  throw new Error("TODO");
}
