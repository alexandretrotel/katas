// API: new ReadableStream({ start }) · controller.enqueue / close · for await · new TransformStream · pipeThrough · TextDecoderStream · CompressionStream
// The streams of the browser. response.body is one of them.

// A stream that gives each item, then ends.
export function fromArray<T>(items: T[]): ReadableStream<T> {
  throw new Error("TODO");
}

// Reads the stream to the end, and returns all the items.
export async function toArray<T>(stream: ReadableStream<T>): Promise<T[]> {
  throw new Error("TODO");
}

// A TransformStream that only keeps the items that pass the test.
export function filter<T>(test: (item: T) => boolean): TransformStream<T, T> {
  throw new Error("TODO");
}

// Reads a stream of bytes as text, even if a character is cut between two pieces.
export async function readText(stream: ReadableStream<Uint8Array<ArrayBuffer>>): Promise<string> {
  throw new Error("TODO");
}

// Compresses the data of the blob with gzip.
export function gzip(blob: Blob): ReadableStream<Uint8Array<ArrayBuffer>> {
  throw new Error("TODO");
}
