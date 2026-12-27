import { nextDiagnostic } from "@codemirror/lint";
import type { EditorView } from "@codemirror/view";
import { Button } from "@ui-sdk/react/button";
import type { RefObject } from "react";

import { useLanguageStatus } from "./lsp.ts";

const LABELS = {
  starting: "is starting…",
  ready: "is ready",
  offline: "is offline, trying again…",
};

type Props = { file: string; errors: number; saved: string; view: RefObject<EditorView | null> };

export function StatusBar({ file, errors, saved, view }: Props) {
  const status = useLanguageStatus(file);
  function showNextError() {
    if (!view.current) return;
    view.current.focus();
    nextDiagnostic(view.current);
  }
  return (
    <footer className="status-bar">
      <span className={`language ${status}`} role="status">
        {file.endsWith(".rs") ? "Rust" : "TypeScript"} {LABELS[status]}
      </span>
      {errors > 0 && (
        <Button className="errors" onClick={showNextError}>
          {errors} {errors === 1 ? "problem" : "problems"}
        </Button>
      )}
      <span className="saved" role="status">
        {saved}
      </span>
    </footer>
  );
}
