import type { TestResult } from "../cli/reporters/print.ts";

export type RunResult = { tests?: TestResult[]; error?: string; ms?: number };
