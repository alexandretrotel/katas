import { ArrowUpRight } from "lucide-react";

import type { KataDocs } from "./docs.ts";
import { Code, InlineCode } from "./highlight.tsx";

export function DocsPanel({ docs, file }: { docs: KataDocs | undefined; file: string }) {
  return (
    <section className="card" aria-label="Docs">
      <header>
        <h2>Docs</h2>
        {docs && (
          <a className="link" href={docs.link} target="_blank" rel="noreferrer">
            Official docs
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </header>
      <div className="scroll docs" tabIndex={0}>
        {!docs && <p className="hint">There are no docs for this kata yet.</p>}
        {docs?.apis.map(({ name, text, code }) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>
              <InlineCode text={text} />
            </p>
            {code && <Code code={code} file={file} />}
          </article>
        ))}
      </div>
    </section>
  );
}
