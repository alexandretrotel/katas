// API: execFile (promisify) · spawn (stdin, stdout, "close") · fork (send, "message")
import { execFile, fork, type Serializable, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";

// Runs a program without a shell and returns its stdout, without spaces around it.
export async function run(command: string, args: string[]): Promise<string> {
  throw new Error("TODO");
}

// Runs a program and returns its exit code, even if it fails.
export async function exitCode(command: string, args: string[]): Promise<number> {
  throw new Error("TODO");
}

// Sends `input` to the stdin of the program and returns all its stdout.
export async function pipeInto(command: string, args: string[], input: string): Promise<string> {
  throw new Error("TODO");
}

// Starts `file` with an IPC channel, sends it `message`,
// and returns its first answer. Remember to stop the child.
export async function askChild(file: string, message: Serializable): Promise<unknown> {
  throw new Error("TODO");
}
