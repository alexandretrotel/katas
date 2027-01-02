import fs from "node:fs";
import path from "node:path";

export type Runner = "node" | "vitest" | "cargo";
export type Kata = { id: string; name: string; runner: Runner; folder: string; file: string };

export const ROOT = path.join(import.meta.dirname, "..");

export const FOLDERS: Record<string, Runner> = {
  "01-basics/node": "node",
  "01-basics/rust": "cargo",
  "01-basics/react": "vitest",
  "01-basics/web": "node",
  "01-basics/effect": "node",
  "02-intermediate/node": "node",
  "02-intermediate/rust": "cargo",
  "02-intermediate/react": "vitest",
  "03-advanced/node": "node",
  "03-advanced/react": "node",
  "03-advanced/postgres": "cargo",
};

const STD_CONCURRENCY_TOKIO = "sct";
const rustOrder = (file: string) => STD_CONCURRENCY_TOKIO.indexOf(file.charAt(0));

export function findKatas(wanted: string): Kata[] {
  return Object.entries(FOLDERS)
    .flatMap(([id, runner]) => {
      const folder = path.join(ROOT, "katas", id);
      return fs
        .readdirSync(path.join(folder, "src"))
        .filter((file) => file !== "lib.rs" && /\.(ts|tsx|rs)$/.test(file))
        .sort((a, b) => rustOrder(a) - rustOrder(b) || a.localeCompare(b))
        .map((file) => {
          const { name } = path.parse(file);
          return { id: `${id}/${name}`, name, runner, folder, file: `katas/${id}/src/${file}` };
        });
    })
    .filter(({ id }) => id.includes(wanted));
}
