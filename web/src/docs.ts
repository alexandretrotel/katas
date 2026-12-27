import { DOCS } from "../docs/katas.ts";

export type Api = { name: string; text: string; code: string };
export type KataDocs = { link: string; apis: Api[] };

const files = import.meta.glob<string>("../docs/*.md", { query: "?raw", import: "default" });

const hintFiles = import.meta.glob<string>("../hints/*.md", { query: "?raw", import: "default" });

export async function loadHints(id: string): Promise<string[]> {
  const markdown = await hintFiles[`../hints/${id.split("/")[1]}.md`]?.();
  const section = markdown?.split(/^## /m).find((text) => text.startsWith(`${id}\n`));
  return section?.split("\n").filter(Boolean).slice(1) ?? [];
}

export function parseDocs(markdown: string): Map<string, Api> {
  const sections = markdown.split(/^## /m).slice(1);
  return new Map(
    sections.map((section) => {
      const [, name = "", text = "", code = ""] =
        /^(.+)\n([\s\S]*?)(?:```\w+\n([\s\S]*?)```\s*)?$/.exec(section) ?? [];
      return [name, { name, text: text.trim(), code: code.trimEnd() }];
    }),
  );
}

export async function loadDocs(id: string): Promise<KataDocs | undefined> {
  const docs = DOCS[id];
  if (!docs) return undefined;
  const topic = id.split("/")[1];
  const markdown = await files[`../docs/${topic === "postgres" ? "rust" : topic}.md`]?.();
  if (!markdown) return undefined;
  const all = parseDocs(markdown);
  const [link, names] = docs;
  return { link, apis: names.split(" · ").flatMap((name) => all.get(name) ?? []) };
}
