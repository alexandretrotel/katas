import { readTestFile } from "./test-source.ts";

type Files = Record<string, () => Promise<string>>;

const originals = import.meta.glob("../../katas/*/*/src/*.{ts,tsx,rs}", {
  query: "?raw",
  import: "default",
}) as Files;
const solutions = import.meta.glob("../../katas/*/*/solutions/*.{ts,tsx,rs}", {
  query: "?raw",
  import: "default",
}) as Files;

const tests = import.meta.glob("../../katas/*/*/{test,tests}/*.{ts,tsx,rs}", {
  query: "?raw",
  import: "default",
}) as Files;

function load(files: Files, file: string): Promise<string> {
  const read = files[`../../${file}`];
  if (!read) throw new Error(`No file ${file}`);
  return read();
}

export const loadOriginal = (file: string) => load(originals, file);
export const loadSolution = (file: string) => load(solutions, file.replace("/src/", "/solutions/"));

export async function loadTests(file: string) {
  const isRust = file.endsWith(".rs");
  const test = isRust
    ? file.replace("/src/", "/tests/")
    : file.replace("/src/", "/test/").replace(/\.tsx?$/, ".test$&");
  return readTestFile(await load(tests, test), isRust);
}
