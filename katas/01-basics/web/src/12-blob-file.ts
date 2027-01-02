// API: new Blob · new File · blob.slice · blob.text · blob.bytes · bytes.toBase64 · URL.createObjectURL / revokeObjectURL
// A Blob is data that does not change. A File is a Blob with a name, like in <input type="file">.

// A File of type "text/csv". [["name", "age"], ["Ann", "30"]] → "name,age\nAnn,30"
export function csvFile(name: string, rows: string[][]): File {
  throw new Error("TODO");
}

// Accepts only the images of `maxBytes` or less.
export function isGoodImage(file: File, maxBytes: number): boolean {
  throw new Error("TODO");
}

// The text of the first `size` bytes, without reading the rest.
export function firstText(blob: Blob, size: number): Promise<string> {
  throw new Error("TODO");
}

// new Blob(["hi"], { type: "text/plain" }) → "data:text/plain;base64,aGk="
export async function toDataUrl(blob: Blob): Promise<string> {
  throw new Error("TODO");
}

// Gives a temporary "blob:..." URL to `use`, and returns its result.
// Then frees the URL, even if `use` throws: if not, the Blob stays in memory.
export async function withUrl<T>(blob: Blob, use: (url: string) => Promise<T>): Promise<T> {
  throw new Error("TODO");
}
