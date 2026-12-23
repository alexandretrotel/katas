// API: execFile (promisify) · spawn (stdin, stdout, "close") · fork (send, "message")
import { execFile, fork, type Serializable, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";

// Runs a program without a shell and returns its stdout, without spaces around it.
export async function run(command: string, args: string[]): Promise<string> {
  const { stdout } = await promisify(execFile)(command, args);
  return stdout.trim();
}

// Runs a program and returns its exit code, even if it fails.
export async function exitCode(command: string, args: string[]): Promise<number> {
  const [code] = await once(spawn(command, args), "close");
  return code;
}

// Sends `input` to the stdin of the program and returns all its stdout.
export async function pipeInto(command: string, args: string[], input: string): Promise<string> {
  const child = spawn(command, args);
  child.stdin.end(input);
  let output = "";
  for await (const chunk of child.stdout.setEncoding("utf8")) output += chunk;
  return output;
}

// Starts `file` with an IPC channel, sends it `message`,
// and returns its first answer. Remember to stop the child.
export async function askChild(file: string, message: Serializable): Promise<unknown> {
  const child = fork(file);
  child.send(message);
  const [answer] = await once(child, "message");
  child.kill();
  return answer;
}
