// Article: Streams and backpressure
// API: stream.write (true / false) · "drain" · end · writableLength · writableHighWaterMark · writableNeedDrain
import { once } from "node:events";

// { buffered, limit, full }: bytes waiting, the limit, and do we need to wait for "drain"?
export function pressure(stream) {
  return {
    buffered: stream.writableLength,
    limit: stream.writableHighWaterMark,
    full: stream.writableNeedDrain,
  };
}

// Writes all the chunks. When write() returns false, stop until the
// next "drain". Ends the stream and waits for "finish".
export async function writeAll(stream, chunks) {
  for (const chunk of chunks) {
    if (!stream.write(chunk)) await once(stream, "drain");
  }
  stream.end();
  await once(stream, "finish");
}
