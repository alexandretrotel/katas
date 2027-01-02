// API: new ReadableStream({ start }) · controller.enqueue / close · for await · new TransformStream · pipeThrough · TextDecoderStream · CompressionStream
// The streams of the browser. response.body is one of them.

// A stream that gives each item, then ends.
export function fromArray<T>(items: T[]): ReadableStream<T> {
  return new ReadableStream({
    start(controller) {
      for (const item of items) controller.enqueue(item);
      controller.close();
    },
  });
}

// Reads the stream to the end, and returns all the items.
export async function toArray<T>(stream: ReadableStream<T>): Promise<T[]> {
  const items: T[] = [];
  for await (const item of stream) items.push(item);
  return items;
}

// A TransformStream that only keeps the items that pass the test.
export function filter<T>(test: (item: T) => boolean): TransformStream<T, T> {
  return new TransformStream({
    transform(item, controller) {
      if (test(item)) controller.enqueue(item);
    },
  });
}

// Reads a stream of bytes as text, even if a character is cut between two pieces.
export async function readText(stream: ReadableStream<Uint8Array<ArrayBuffer>>): Promise<string> {
  let text = "";
  for await (const piece of stream.pipeThrough(new TextDecoderStream())) text += piece;
  return text;
}

// Compresses the data of the blob with gzip.
export function gzip(blob: Blob): ReadableStream<Uint8Array<ArrayBuffer>> {
  return blob.stream().pipeThrough(new CompressionStream("gzip"));
}
