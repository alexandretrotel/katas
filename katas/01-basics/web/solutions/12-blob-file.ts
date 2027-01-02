// API: new Blob · new File · blob.slice · blob.text · blob.bytes · bytes.toBase64 · URL.createObjectURL / revokeObjectURL
// A Blob is data that does not change. A File is a Blob with a name, like in <input type="file">.

// A File of type "text/csv". [["name", "age"], ["Ann", "30"]] → "name,age\nAnn,30"
export function csvFile(name: string, rows: string[][]): File {
  return new File([rows.map((row) => row.join(",")).join("\n")], name, { type: "text/csv" });
}

// Accepts only the images of `maxBytes` or less.
export function isGoodImage(file: File, maxBytes: number): boolean {
  return file.type.startsWith("image/") && file.size <= maxBytes;
}

// The text of the first `size` bytes, without reading the rest.
export function firstText(blob: Blob, size: number): Promise<string> {
  return blob.slice(0, size).text();
}

// new Blob(["hi"], { type: "text/plain" }) → "data:text/plain;base64,aGk="
export async function toDataUrl(blob: Blob): Promise<string> {
  const bytes = await blob.bytes();
  return `data:${blob.type};base64,${bytes.toBase64()}`;
}

// Gives a temporary "blob:..." URL to `use`, and returns its result.
// Then frees the URL, even if `use` throws: if not, the Blob stays in memory.
export async function withUrl<T>(blob: Blob, use: (url: string) => Promise<T>): Promise<T> {
  const url = URL.createObjectURL(blob);
  try {
    return await use(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}
