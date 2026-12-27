import type { ReactNode } from "react";

import { tokenize } from "./tokens.ts";

export function Code({ code, file }: { code: string; file: string }) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const { from, to, color } of tokenize(code, file)) {
    parts.push(
      code.slice(end, from),
      <span key={from} style={{ color }}>
        {code.slice(from, to)}
      </span>,
    );
    end = to;
  }
  parts.push(code.slice(end));
  return (
    <pre>
      <code>{parts}</code>
    </pre>
  );
}
