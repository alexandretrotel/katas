import fs from "node:fs";
import path from "node:path";

import { DOCS } from "./docs/katas.ts";
import type { Kata } from "./katas.ts";

export type Api = { name: string; text: string; code: string };
export type Docs = { link: string; apis: Api[] };

const topicOf = ({ id }: Kata) => id.split("/")[1] ?? "";

function readSections(folder: string, topic: string): string[] {
  const file = path.join(import.meta.dirname, folder, `${topic}.md`);
  return fs.readFileSync(file, "utf8").split(/^## /m).slice(1);
}

function readApi(section: string): Api {
  const [, name = "", text = "", code = ""] =
    /^(.+)\n([\s\S]*?)(?:```\w+\n([\s\S]*?)```\s*)?$/.exec(section) ?? [];
  return { name, text: text.trim(), code: code.trimEnd() };
}

export function findDocs(kata: Kata): Docs {
  const [link, names] = DOCS[kata.id] ?? ["", ""];
  const topic = topicOf(kata);
  const all = readSections("docs", topic === "postgres" ? "rust" : topic).map(readApi);
  const apis = names.split(" · ").flatMap((name) => all.find((api) => api.name === name) ?? []);
  return { link, apis };
}

export function findHints(kata: Kata): string[] {
  const section = readSections("hints", topicOf(kata)).find((text) =>
    text.startsWith(`${kata.id}\n`),
  );
  return section?.split("\n").filter(Boolean).slice(1) ?? [];
}
