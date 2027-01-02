import { spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import path from "node:path";
import { text } from "node:stream/consumers";

import { type Kata, ROOT, type Runner } from "./katas.ts";
import { readTests, type TestResult, withoutStack } from "./reporters/print.ts";

const TIME_LIMIT = 10_000;
const REPORTER = path.join(import.meta.dirname, "reporters", "node.ts");

async function run(command: string, args: string[], cwd: string, signal: AbortSignal) {
  signal.throwIfAborted();
  const child = spawn(command, args, { cwd, detached: true, stdio: ["ignore", "pipe", "pipe"] });
  const killGroup = () => {
    try {
      if (child.pid) process.kill(-child.pid, "SIGKILL");
    } catch {}
  };
  signal.addEventListener("abort", killGroup, { once: true });
  await once(child, "spawn");
  const [stdout, stderr] = await Promise.all([text(child.stdout), text(child.stderr)]);
  signal.removeEventListener("abort", killGroup);
  signal.throwIfAborted();
  return { stdout, stderr };
}

async function runWithLimit(command: string, args: string[], cwd: string, signal: AbortSignal) {
  const limit = AbortSignal.timeout(TIME_LIMIT);
  try {
    return await run(command, args, cwd, AbortSignal.any([signal, limit]));
  } catch (error) {
    if (error !== limit.reason) throw error;
    throw new Error(
      "The tests did not finish in 10 seconds. Is there a loop or a promise that never ends?",
    );
  }
}

async function runNode({ name, folder, file, runner }: Kata, signal: AbortSignal) {
  const setups = runner === "dom" ? ["jsx.ts", "dom.ts"] : [];
  const args = [
    ...setups.map((setup) => `--import=${path.join(ROOT, "setup", setup)}`),
    `--test-reporter=${REPORTER}`,
    `test/${name}.test${path.extname(file)}`,
  ];
  const { stdout, stderr } = await runWithLimit("node", args, folder, signal);
  return orCrash(readTests(stdout), stderr);
}

async function runCargo({ name, folder }: Kata, signal: AbortSignal): Promise<TestResult[]> {
  const args = ["test", "--color=never", "--message-format=short", "--test", name];
  const build = await run("cargo", [...args, "--no-run"], folder, signal);
  const buildError = build.stderr.split("\n").find((line) => /\berror\b/.test(line));
  if (buildError) throw new Error(buildError);
  const { stdout, stderr } = await runWithLimit("cargo", args, folder, signal);
  const source = fs.readFileSync(path.join(folder, "tests", `${name}.rs`), "utf8");
  const position = (test: TestResult) => source.indexOf(`fn test_${test.name}(`);
  return orCrash(readCargo(stdout), stderr).sort((a, b) => position(a) - position(b));
}

export function readCargo(output: string): TestResult[] {
  const errorOf = (name: string) => {
    const [, body = ""] = output.split(`---- ${name} stdout ----\n`);
    const [report = ""] = body.split(/\n---- |\nfailures:|\nnote: run with/);
    return report.replace(new RegExp(`^[\\s\\S]*thread '${name}'.* panicked at .*:\\n`), "").trim();
  };
  return [...output.matchAll(/^test (\S+)(?: - should panic)? \.\.\. (ok|FAILED)$/gm)].map(
    ([, name = "", status]) => ({
      name: name.replace(/^test_/, ""),
      error: status === "ok" ? undefined : errorOf(name),
    }),
  );
}

function orCrash(tests: TestResult[], stderr: string): TestResult[] {
  if (tests.length === 0)
    throw new Error(withoutStack(stderr).trim() || "The tests stopped before the end.");
  return tests;
}

const RUNNERS: Record<Runner, typeof runNode> = {
  node: runNode,
  dom: runNode,
  cargo: runCargo,
};

export const runTests = (kata: Kata, signal: AbortSignal) => RUNNERS[kata.runner](kata, signal);
