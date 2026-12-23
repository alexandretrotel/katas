import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";

const TEST_LIMIT = 30_000;
const TOO_SLOW = "The tests did not finish in 30 seconds. Is there a loop or a promise that never ends?";

// Runs a program in its own group, so we can stop it with all its children.
function start(command, args, cwd, { signal, limit } = {}) {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    const child = spawn(command, args, { cwd, detached: true, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    let errors = "";
    let timedOut = false;
    const stop = () => {
      try {
        process.kill(-child.pid, "SIGKILL");
      } catch {
        // already stopped
      }
    };
    const timer = limit && setTimeout(() => ((timedOut = true), stop()), limit);
    signal?.addEventListener("abort", stop, { once: true });
    child.stdout.setEncoding("utf8").on("data", (text) => (output += text));
    child.stderr.setEncoding("utf8").on("data", (text) => (errors += text));
    child.on("error", reject);
    child.on("close", () => {
      clearTimeout(timer);
      signal?.removeEventListener("abort", stop);
      if (signal?.aborted) return reject(signal.reason); // the output is not complete
      resolve({ output: stripVTControlCharacters(output), errors: stripVTControlCharacters(errors), timedOut });
    });
  });
}

async function runNode(kata, signal) {
  const reporter = path.join(import.meta.dirname, "reporter.js");
  const testFile = `test/${kata.name}.test.js`;
  const args = ["--test", `--test-reporter=${reporter}`, "--test-reporter-destination=stdout", testFile];
  const { output, errors, timedOut } = await start(process.execPath, args, kata.cwd, { signal, limit: TEST_LIMIT });
  if (timedOut) return { tests: [], problem: TOO_SLOW };
  const events = output.split("\n").filter(Boolean).map((line) => JSON.parse(line));
  const tests = events.filter((event) => event.name && !event.name.endsWith(".test.js"));
  const stderr = errors + events.map((event) => event.stderr ?? "").join("");
  return { tests, problem: tests.length === 0 ? crash(stderr) : undefined };
}

async function runVitest(kata, signal) {
  const vitest = path.join(kata.cwd, "node_modules/vitest/vitest.mjs");
  if (!fs.existsSync(vitest)) return { tests: [], problem: "The packages are missing. Run: mise run setup" };
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "katas-"));
  try {
    const report = path.join(folder, "report.json");
    const args = [vitest, "run", "--reporter=json", `--outputFile=${report}`, `test/${kata.name}.test.jsx`];
    const { errors, timedOut } = await start(process.execPath, args, kata.cwd, { signal, limit: TEST_LIMIT });
    if (timedOut) return { tests: [], problem: TOO_SLOW };
    if (!fs.existsSync(report)) return { tests: [], problem: crash(errors) };
    const [file] = JSON.parse(fs.readFileSync(report, "utf8")).testResults;
    const tests = (file?.assertionResults ?? []).map(({ title, status, failureMessages }) => ({
      name: title,
      ok: status === "passed",
      error: failureMessages?.[0] && cleanStack(failureMessages[0]),
    }));
    return { tests, problem: tests.length === 0 ? cleanStack(file?.message || errors) : undefined };
  } finally {
    fs.rmSync(folder, { recursive: true, force: true });
  }
}

async function runCargo(kata, signal) {
  const args = ["test", "--quiet", "--color=never", "--message-format=short", "--test", kata.name];
  // Building has no time limit: the first time, it can be slow.
  const build = await start("cargo", [...args, "--no-run"], kata.cwd, { signal });
  const buildError = build.errors.split("\n").find((line) => /\berror\b/.test(line));
  if (buildError) return { tests: [], problem: buildError };
  const { output, errors, timedOut } = await start("cargo", args.filter((arg) => arg !== "--quiet"), kata.cwd, {
    signal,
    limit: TEST_LIMIT,
  });
  if (timedOut) return { tests: [], problem: TOO_SLOW };
  // Cargo prints the tests in any order: use the order of the file.
  const source = fs.readFileSync(path.join(kata.cwd, "tests", `${kata.name}.rs`), "utf8");
  const position = (test) => source.indexOf(`fn test_${test.name}(`);
  const tests = parseCargo(output).sort((a, b) => position(a) - position(b));
  return { tests, problem: tests.length === 0 ? crash(errors) : undefined };
}

// Reads the text that `cargo test` prints.
export function parseCargo(output) {
  const messages = new Map();
  for (const [, name, body] of output.matchAll(/^---- (\S+) stdout ----\n([\s\S]*?)(?=\n---- |\nfailures:|$(?![\s\S]))/gm)) {
    const panic = body.match(new RegExp(`thread '${name}'.* panicked at (.*):\\n([\\s\\S]*)`));
    const text = (panic?.[2] ?? body).replace(/\nnote: run with[\s\S]*/, "").trim();
    messages.set(name, text);
  }
  return [...output.matchAll(/^test (\S+)(?: - should panic)? \.\.\. (ok|FAILED)$/gm)].map(([, name, status]) => ({
    name: name.replace(/^test_/, ""),
    ok: status === "ok",
    error: messages.get(name),
  }));
}

// The message without the "    at file.js:1:2" lines.
function cleanStack(text) {
  return text.split(/\n\s+at /)[0].replace(/^(Assertion)?Error: /, "").trim();
}

// The useful part when the file does not even load: where, and which error.
function crash(text) {
  const lines = text.split("\n");
  const error = lines.findIndex((line) => /^\w*Error\b/.test(line));
  if (error === -1) return text.trim() || "The tests stopped before the end.";
  const place = lines.find((line) => /^(file:\/\/)?\/.*:\d+$/.test(line));
  return [place?.replace(/^file:\/\//, ""), lines[error]].filter(Boolean).join("\n");
}

export function isTodo(test) {
  return !test.ok && /^(TODO|not yet implemented)|Error: TODO\b|but got 'TODO'$/.test(test.error ?? "");
}

const RUNNERS = { node: runNode, vitest: runVitest, cargo: runCargo };

// → { tests: [{ name, ok, error }], problem } ; `problem` is set when no test could run.
// Never rejects.
export async function runKata(kata, signal) {
  try {
    return await RUNNERS[kata.kind](kata, signal);
  } catch (error) {
    if (error.code === "ENOENT") return { tests: [], problem: `Cannot find ${error.path}. Run: mise run setup` };
    return { tests: [], problem: error.message };
  }
}
