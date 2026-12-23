import fs from "node:fs";
import path from "node:path";

// The learning path, in order. `kind` says how to run the tests.
export const FOLDERS = [
  { folder: "basics/node", kind: "node" },
  { folder: "basics/rust", kind: "cargo" },
  { folder: "basics/react", kind: "vitest" },
  { folder: "patterns/node", kind: "node" },
  { folder: "patterns/rust", kind: "cargo" },
  { folder: "patterns/react", kind: "vitest" },
  { folder: "internals/node", kind: "node" },
  { folder: "internals/react", kind: "node" },
  { folder: "internals/postgres", kind: "cargo" },
];

// In basics/rust, the order is std (s), concurrency (c), then Tokio (t).
const RUST_ORDER = "sct";

function compareNames(a, b) {
  return RUST_ORDER.indexOf(a[0]) - RUST_ORDER.indexOf(b[0]) || a.localeCompare(b);
}

// All the katas, or only the ones in `only` ("basics/react" or "basics").
export function findKatas(root, only = "") {
  const wanted = only.replace(/\/+$/, "");
  const folders = FOLDERS.filter(({ folder }) => !wanted || folder === wanted || folder.startsWith(`${wanted}/`));
  if (folders.length === 0) {
    throw new Error(`Unknown folder "${only}". Choose one of: ${FOLDERS.map((f) => f.folder).join(", ")}`);
  }
  return folders.flatMap(({ folder, kind }) =>
    fs
      .readdirSync(path.join(root, folder, "src"))
      .filter((file) => file !== "lib.rs" && /\.(js|jsx|rs)$/.test(file))
      .sort(compareNames)
      .map((file) => ({
        id: `${folder}/${path.parse(file).name}`,
        name: path.parse(file).name,
        folder,
        kind,
        cwd: path.join(root, folder),
        file: path.join(folder, "src", file),
        solution: path.join(folder, "solutions", file),
      })),
  );
}

// The comments at the top of the file: the useful APIs.
export function readHint(source) {
  const lines = source.split("\n");
  const end = lines.findIndex((line) => !line.startsWith("//"));
  return lines
    .slice(0, end)
    .map((line) => line.replace(/^\/\/ ?/, ""))
    .join("\n");
}
