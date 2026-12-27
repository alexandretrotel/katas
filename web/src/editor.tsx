import {
  acceptCompletion,
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
} from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { rust } from "@codemirror/lang-rust";
import {
  bracketMatching,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language";
import { diagnosticCount } from "@codemirror/lint";
import { search, searchKeymap } from "@codemirror/search";
import { EditorState } from "@codemirror/state";
import {
  drawSelection,
  EditorView,
  highlightActiveLine,
  highlightActiveLineGutter,
  keymap,
  lineNumbers,
  tooltips,
} from "@codemirror/view";
import { classHighlighter } from "@lezer/highlight";
import { type RefObject, useEffect, useRef } from "react";

import { editorColors } from "./editor-colors.ts";
import { editorTheme } from "./editor-theme.ts";
import { languageServer } from "./lsp.ts";

const HAS_MOUSE = window.matchMedia("(hover: hover)").matches;

type Props = {
  file: string;
  code: string;
  readOnly?: boolean;
  onChange?: (code: string) => void;
  onErrorCount?: (count: number) => void;
  view?: RefObject<EditorView | null>;
};

export function Editor({
  file,
  code,
  readOnly = false,
  onChange,
  onErrorCount,
  view: handle,
}: Props) {
  const parent = useRef<HTMLDivElement>(null);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });

  useEffect(() => {
    if (!parent.current) return;
    const isRust = file.endsWith(".rs");
    const view = new EditorView({
      parent: parent.current,
      doc: code,
      extensions: [
        editorTheme,
        lineNumbers(),
        history(),
        drawSelection(),
        EditorView.lineWrapping,
        indentOnInput(),
        bracketMatching(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        search({ top: true }),
        indentUnit.of(isRust ? "    " : "  "),
        isRust ? rust() : javascript({ typescript: true, jsx: file.endsWith(".tsx") }),
        editorColors(file),
        syntaxHighlighting(classHighlighter),
        tooltips({ parent: document.body }),
        EditorState.readOnly.of(readOnly),
        EditorView.contentAttributes.of({ "aria-label": readOnly ? `Solution: ${file}` : file }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) change.current?.(update.state.doc.toString());
          const errors = diagnosticCount(update.state);
          if (errors !== diagnosticCount(update.startState)) onErrorCount?.(errors);
        }),
        readOnly ? [] : [closeBrackets(), autocompletion(), languageServer(file)],
        keymap.of([
          { key: "Tab", run: acceptCompletion },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
      ],
    });
    if (HAS_MOUSE) view.focus();
    if (handle) handle.current = view;
    return () => {
      if (handle) handle.current = null;
      onErrorCount?.(0);
      view.destroy();
    };
  }, []);

  return <div className="editor" ref={parent} />;
}
