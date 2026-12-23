// API: execFile (promisify) · spawn (stdin, stdout, "close") · fork (send, "message")
import { execFile, fork, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";

// Runs a program without a shell and returns its stdout, without spaces around it.
export async function run(command, args) {
  throw new Error("TODO");
}

// Runs a program and returns its exit code, even if it fails.
export async function exitCode(command, args) {
  throw new Error("TODO");
}

// Sends `input` to the stdin of the program and returns all its stdout.
export async function pipeInto(command, args, input) {
  throw new Error("TODO");
}

// Starts `file` with an IPC channel, sends it `message`,
// and returns its first answer. Remember to stop the child.
export async function askChild(file, message) {
  throw new Error("TODO");
}
