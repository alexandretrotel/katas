import { type Diagnostic, setDiagnostics } from "@codemirror/lint";
import {
  hoverTooltips,
  LSPClient,
  type LSPClientExtension,
  LSPPlugin,
  serverCompletion,
  signatureHelp,
  type Transport,
} from "@codemirror/lsp-client";
import type { Extension } from "@codemirror/state";
import { EditorView, ViewPlugin, type ViewUpdate } from "@codemirror/view";
import { useSyncExternalStore } from "react";

const ROOT = "file:///app";
const RETRY_DELAY = 2000;
const CHECK_DELAY = 400;
const HINT = 4;

type Language = "typescript" | "rust";
export type LanguageStatus = "starting" | "ready" | "offline";
type ServerDiagnostic = {
  range: Record<"start" | "end", { line: number; character: number }>;
  severity?: number;
  message: string;
};

const RUST_OPTIONS = {
  checkOnSave: false,
  diagnostics: { experimental: { enable: true } },
};

const statuses = new Map<Language, LanguageStatus>();
const listeners = new Set<() => void>();

const languageOf = (file: string): Language => (file.endsWith(".rs") ? "rust" : "typescript");

function setStatus(language: Language, status: LanguageStatus): void {
  if (statuses.get(language) === status) return;
  statuses.set(language, status);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useLanguageStatus = (file: string) =>
  useSyncExternalStore(subscribe, () => statuses.get(languageOf(file)) ?? "starting");

const SEVERITIES = ["error", "error", "warning", "info"] as const;

function showDiagnostics(view: EditorView, plugin: LSPPlugin, items: ServerDiagnostic[]): void {
  const diagnostics = items
    .filter(({ severity }) => severity !== HINT)
    .map(({ range, severity = 1, message }): Diagnostic => {
      const place = (position: { line: number; character: number }) =>
        plugin.unsyncedChanges.mapPos(plugin.fromPosition(position, plugin.syncedDoc));
      return {
        from: place(range.start),
        to: place(range.end),
        severity: SEVERITIES[severity] ?? "info",
        message,
      };
    });
  view.dispatch(setDiagnostics(view.state, diagnostics));
}

const checker = ViewPlugin.fromClass(
  class {
    timer = 0;
    view: EditorView;
    onStatus = () => void this.check();

    constructor(view: EditorView) {
      this.view = view;
      listeners.add(this.onStatus);
      void this.check();
    }

    update({ docChanged }: ViewUpdate) {
      if (!docChanged) return;
      clearTimeout(this.timer);
      this.timer = window.setTimeout(() => void this.check(), CHECK_DELAY);
    }

    async check() {
      await Promise.resolve();
      const plugin = LSPPlugin.get(this.view);
      if (!plugin) return;
      const { client, uri } = plugin;
      try {
        await client.initializing;
        client.sync();
        const doc = plugin.syncedDoc;
        const report = await client.request<object, { items?: ServerDiagnostic[] }>(
          "textDocument/diagnostic",
          { textDocument: { uri } },
        );
        if (LSPPlugin.get(this.view) !== plugin || plugin.syncedDoc !== doc) return;
        showDiagnostics(this.view, plugin, report.items ?? []);
      } catch {}
    }

    destroy() {
      listeners.delete(this.onStatus);
      clearTimeout(this.timer);
    }
  },
);

function transport(socket: WebSocket): Transport {
  const handlers = new Set<(message: string) => void>();
  const send = (message: string) => {
    if (socket.readyState === WebSocket.OPEN) socket.send(message);
  };
  socket.addEventListener("message", ({ data }) => {
    const { id, method } = JSON.parse(data) as { id?: number; method?: string };
    if (id !== undefined && method)
      return send(JSON.stringify({ jsonrpc: "2.0", id, result: null }));
    for (const handler of handlers) handler(data);
  });
  return {
    send,
    subscribe: (handler) => handlers.add(handler),
    unsubscribe: (handler) => handlers.delete(handler),
  };
}

function connect(client: LSPClient, language: Language): void {
  const socket = new WebSocket(`/api/lsp/${language}`);
  socket.addEventListener("open", async () => {
    setStatus(language, "starting");
    client.connect(transport(socket));
    try {
      await client.initializing;
      if (language === "typescript") setStatus(language, "ready");
    } catch {
      socket.close();
    }
  });
  socket.addEventListener("close", () => {
    setStatus(language, "offline");
    client.disconnect();
    client.initializing.catch(() => {});
    setTimeout(() => connect(client, language), RETRY_DELAY);
  });
}

const rustStatus: LSPClientExtension = {
  clientCapabilities: { experimental: { serverStatusNotification: true } },
  notificationHandlers: {
    "experimental/serverStatus": (_client, { quiescent }) => {
      setStatus("rust", quiescent ? "ready" : "starting");
      return true;
    },
  },
};

const clients = new Map<Language, LSPClient>();

function getClient(language: Language): LSPClient {
  const existing = clients.get(language);
  if (existing) return existing;
  const isRust = language === "rust";
  const client = new LSPClient({
    rootUri: ROOT,
    timeout: 10_000,
    initializationOptions: isRust ? RUST_OPTIONS : {},
    extensions: [
      serverCompletion(),
      hoverTooltips(),
      signatureHelp(),
      rustStatus,
      {
        clientCapabilities: { textDocument: { diagnostic: {} } },
        editorExtension: checker,
      },
    ],
  });
  clients.set(language, client);
  connect(client, language);
  return client;
}

export function languageServer(file: string): Extension {
  const isRust = file.endsWith(".rs");
  const languageId = isRust ? "rust" : file.endsWith(".tsx") ? "typescriptreact" : "typescript";
  return getClient(languageOf(file)).plugin(`${ROOT}/${file}`, languageId);
}
