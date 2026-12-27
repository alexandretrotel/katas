import { diff } from "@codemirror/merge";
import type { EditorView } from "@codemirror/view";

import { formatAnswer } from "./api.ts";

export async function formatEditor(view: EditorView, id: string): Promise<void> {
  const { doc } = view.state;
  const code = doc.toString();
  const formatted = await formatAnswer(id, code).catch(() => code);
  if (formatted === code || view.state.doc !== doc) return;
  view.dispatch({
    changes: diff(code, formatted).map(({ fromA, toA, fromB, toB }) => ({
      from: fromA,
      to: toA,
      insert: formatted.slice(fromB, toB),
    })),
    userEvent: "format",
  });
}
