import fs from "node:fs";
import path from "node:path";

type Kind = "node" | "vitest" | "cargo";

export type Kata = {
  id: string;
  name: string;
  folder: string;
  kind: Kind;
  cwd: string;
  file: string;
  solution: string;
};

// The learning path, in order. `kind` says how to run the tests.
export const FOLDERS: { folder: string; kind: Kind }[] = [
  { folder: "basics/node", kind: "node" },
  { folder: "basics/rust", kind: "cargo" },
  { folder: "basics/react", kind: "vitest" },
  { folder: "intermediate/node", kind: "node" },
  { folder: "intermediate/rust", kind: "cargo" },
  { folder: "intermediate/react", kind: "vitest" },
  { folder: "advanced/node", kind: "node" },
  { folder: "advanced/react", kind: "node" },
  { folder: "advanced/postgres", kind: "cargo" },
];

// In basics/rust, the order is std (s), concurrency (c), then Tokio (t).
const RUST_ORDER = "sct";

function compareNames(a: string, b: string): number {
  return RUST_ORDER.indexOf(a.charAt(0)) - RUST_ORDER.indexOf(b.charAt(0)) || a.localeCompare(b);
}

// All the katas, or only the ones in `only` ("basics/react" or "basics").
export function findKatas(root: string, only = ""): Kata[] {
  const wanted = only.replace(/\/+$/, "");
  const folders = FOLDERS.filter(({ folder }) => !wanted || folder === wanted || folder.startsWith(`${wanted}/`));
  if (folders.length === 0) {
    throw new Error(`Unknown folder "${only}". Choose one of: ${FOLDERS.map((f) => f.folder).join(", ")}`);
  }
  return folders.flatMap(({ folder, kind }) =>
    fs
      .readdirSync(path.join(root, "katas", folder, "src"))
      .filter((file) => file !== "lib.rs" && /\.(ts|tsx|rs)$/.test(file))
      .sort(compareNames)
      .map((file) => ({
        id: `${folder}/${path.parse(file).name}`,
        name: path.parse(file).name,
        folder,
        kind,
        cwd: path.join(root, "katas", folder),
        file: path.join("katas", folder, "src", file),
        solution: path.join("katas", folder, "solutions", file),
      })),
  );
}

// The comments at the top of the file: the useful APIs.
export function readHint(source: string): string {
  const lines = source.split("\n");
  const end = lines.findIndex((line) => !line.startsWith("//"));
  return lines
    .slice(0, end)
    .map((line) => line.replace(/^\/\/ ?/, ""))
    .join("\n");
}
