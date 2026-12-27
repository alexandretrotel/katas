import type { RunResult } from "../shared.ts";

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`/api/${path}`, init);
  if (response.ok) return response;
  const { error } = await response.json().catch(() => ({ error: undefined }));
  throw new Error(error ?? `The server answered ${response.status}`);
}

export const getProgress = async (): Promise<string[]> => (await request("progress")).json();

export const getAnswer = async (id: string): Promise<string | null> =>
  (await (await request(`answers/${id}`)).json()).code;

export const saveAnswer = (id: string, code: string) =>
  request(`answers/${id}`, { method: "PUT", body: code, keepalive: true });

export const deleteAnswer = (id: string) => request(`answers/${id}`, { method: "DELETE" });

export const formatAnswer = async (id: string, code: string): Promise<string> =>
  (await (await request(`format/${id}`, { method: "POST", body: code })).json()).code;

export const runAnswer = async (id: string, code: string): Promise<RunResult> =>
  (await request(`run/${id}`, { method: "POST", body: code })).json();
