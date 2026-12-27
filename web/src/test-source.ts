export type TestSource = { name: string; code: string };

const TESTS = /^test(?:\.\w+)?\("((?:[^"\\]|\\.)*)"[\s\S]*?;(?=\n+[^\s})]|\s*$(?![\s\S]))/gm;
const RUST_TESTS = /^(?:#\[.*\]\n)+(?:async )?fn (?:test_)?(\w+)\(\)(?:.*\}$|[\s\S]*?^\}$)/gm;
const IMPORTS = /^(?:import|use) [\s\S]*?;$/gm;

export function readTestFile(source: string, isRust: boolean) {
  const pattern = isRust ? RUST_TESTS : TESTS;
  const tests = [...source.matchAll(pattern)].map(([code, name = ""]): TestSource => ({
    name: isRust ? name : JSON.parse(`"${name}"`),
    code,
  }));
  const shared = source
    .replace(pattern, "")
    .replace(IMPORTS, "")
    .replace(/\n{2,}/g, "\n\n")
    .trim();
  return { tests, shared };
}
