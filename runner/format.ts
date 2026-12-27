import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { text } from "node:stream/consumers";

import { format } from "oxfmt";

import { ROOT } from "../cli/katas.ts";

const { $schema, ...options } = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".oxfmtrc.json"), "utf8"),
);

async function formatRust(code: string): Promise<string> {
  const child = spawn("rustfmt", ["--edition=2024"], { stdio: ["pipe", "pipe", "ignore"] });
  child.on("error", () => {});
  child.stdin.on("error", () => {});
  child.stdin.end(code);
  return text(child.stdout);
}

export async function formatCode(file: string, code: string): Promise<string> {
  if (file.endsWith(".rs")) return (await formatRust(code)) || code;
  const { code: formatted, errors } = await format(file, code, options);
  return errors.length > 0 ? code : formatted;
}
