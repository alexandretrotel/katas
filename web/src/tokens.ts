import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

export type Token = { from: number; to: number; color: string };

const THEMES = { light: "light-plus", dark: "dark-plus" };
const BRACKET_COLORS = [
  "light-dark(#0431fa, #ffd700)",
  "light-dark(#319331, #da70d6)",
  "light-dark(#7b3814, #179fff)",
];

let highlighter: HighlighterCore | undefined;

export async function loadHighlighter(): Promise<void> {
  highlighter ??= await createHighlighterCore({
    engine: createJavaScriptRegexEngine(),
    langs: [
      import("shiki/langs/typescript.mjs"),
      import("shiki/langs/tsx.mjs"),
      import("shiki/langs/rust.mjs"),
    ],
    themes: [import("shiki/themes/light-plus.mjs"), import("shiki/themes/dark-plus.mjs")],
  });
}

function languageOf(file: string): string {
  if (file.endsWith(".rs")) return "rust";
  return file.endsWith(".tsx") ? "tsx" : "typescript";
}

export function tokenize(code: string, file: string): Token[] {
  if (!highlighter) return [];
  const normal = highlighter.getTheme(THEMES.dark).fg.toUpperCase();
  const lines = highlighter.codeToTokensWithThemes(code, {
    lang: languageOf(file),
    themes: THEMES,
  });
  let depth = 0;
  return lines.flat().flatMap(({ content, offset, variants }): Token[] => {
    const { light, dark } = variants;
    if (dark?.color?.toUpperCase() !== normal)
      return [
        {
          from: offset,
          to: offset + content.length,
          color: `light-dark(${light?.color}, ${dark?.color})`,
        },
      ];
    return [...content.matchAll(/[()[\]{}]/g)].map(({ 0: bracket, index }) => {
      const level = "([{".includes(bracket) ? depth++ : (depth = Math.max(0, depth - 1));
      const color = BRACKET_COLORS[level % BRACKET_COLORS.length]!;
      return { from: offset + index, to: offset + index + 1, color };
    });
  });
}
