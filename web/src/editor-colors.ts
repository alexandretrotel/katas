import { type Extension, RangeSetBuilder } from "@codemirror/state";
import {
  Decoration,
  type DecorationSet,
  type EditorView,
  ViewPlugin,
  type ViewUpdate,
} from "@codemirror/view";

import { tokenize } from "./tokens.ts";

const marks = new Map<string, Decoration>();

function markOf(color: string): Decoration {
  const mark = marks.get(color) ?? Decoration.mark({ attributes: { style: `color: ${color}` } });
  marks.set(color, mark);
  return mark;
}

function decorate({ state }: EditorView, file: string): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  for (const { from, to, color } of tokenize(state.doc.toString(), file))
    builder.add(from, to, markOf(color));
  return builder.finish();
}

export const editorColors = (file: string): Extension =>
  ViewPlugin.define(
    (view) => ({
      decorations: decorate(view, file),
      update({ docChanged, view }: ViewUpdate) {
        if (docChanged) this.decorations = decorate(view, file);
      },
    }),
    { decorations: (plugin) => plugin.decorations },
  );
