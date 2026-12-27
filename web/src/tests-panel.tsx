import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { Button } from "@ui-sdk/react/button";
import { ArrowRight, Check, ChevronRight, Circle, Lightbulb, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { isPassed, isTodo, type TestResult } from "../../cli/reporters/print.ts";
import type { RunResult } from "../shared.ts";
import { Code, InlineCode } from "./highlight.tsx";
import type { TestSource } from "./test-source.ts";

const SHARED = "shared code";

function StateIcon({ result }: { result: TestResult | undefined }) {
  if (!result || isTodo(result)) return <Circle className="todo" role="img" aria-label="To do" />;
  return isPassed(result) ? (
    <Check className="passed" role="img" aria-label="Passed" />
  ) : (
    <X className="failed" role="img" aria-label="Failed" />
  );
}

function Hint({ text }: { text: string }) {
  const [isShown, setIsShown] = useState(false);
  if (isShown)
    return (
      <p className="hint-text">
        <Lightbulb aria-hidden="true" />
        <InlineCode text={text} />
      </p>
    );
  return (
    <Button className="button small" onClick={() => setIsShown(true)}>
      <Lightbulb aria-hidden="true" />
      Show a hint
    </Button>
  );
}

type Props = {
  file: string;
  tests: TestSource[];
  shared: string;
  hints: string[];
  result: RunResult | undefined;
  running: boolean;
  onNext: (() => void) | undefined;
};

export function TestsPanel({ file, tests, shared, hints, result, running, onNext }: Props) {
  const [open, setOpen] = useState<string[]>([]);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current?.querySelector(".error")?.scrollIntoView({ block: "nearest" });
  }, [result]);
  const [lastResult, setLastResult] = useState(result);
  const results = result?.tests ?? [];
  const failed = results.filter((test) => !isPassed(test) && !isTodo(test));

  if (result !== lastResult) {
    setLastResult(result);
    if (result?.tests) {
      const passed = results.filter(isPassed).map(({ name }) => name);
      const left = open.filter((name) => !passed.includes(name));
      const [first] = failed;
      setOpen(
        first && !failed.some(({ name }) => left.includes(name)) ? [...left, first.name] : left,
      );
    }
  }

  const rows: { name: string; code?: string }[] = tests.length > 0 ? tests : results;
  const passedCount = results.filter(isPassed).length;
  const isDone = results.length > 0 && passedCount === results.length;

  return (
    <section className="card" aria-label="Tests" aria-busy={running}>
      <header>
        <h2>Tests</h2>
        <p className="score" role="status">
          {result?.error && "Could not run"}
          {results.length > 0 && (
            <>
              <strong className={isDone ? "done" : ""}>
                {passedCount}/{results.length} passed
              </strong>
              {result?.ms !== undefined && ` in ${(result.ms / 1000).toFixed(1)} s`}
            </>
          )}
        </p>
      </header>
      <div ref={list} className="scroll tests" tabIndex={0}>
        {result?.error && <pre className="error">{result.error}</pre>}
        <Accordion multiple value={open} onValueChange={setOpen}>
          {rows.map(({ name, code }, i) => {
            const test = results.find((other) => other.name === name);
            const error = test && !isPassed(test) && !isTodo(test) ? test.error : undefined;
            return (
              <AccordionItem key={name} value={name}>
                <AccordionHeader>
                  <AccordionTrigger>
                    <StateIcon result={test} />
                    <span className="name">{name}</span>
                    <ChevronRight className="chevron" aria-hidden="true" />
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  {error && <pre className="error">{error}</pre>}
                  {code && <Code code={code} file={file} />}
                  {hints[i] && <Hint text={hints[i]} />}
                </AccordionPanel>
              </AccordionItem>
            );
          })}
          {shared && (
            <AccordionItem value={SHARED}>
              <AccordionHeader>
                <AccordionTrigger>
                  <span className="name muted">Code shared by the tests</span>
                  <ChevronRight className="chevron" aria-hidden="true" />
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                <Code code={shared} file={file} />
              </AccordionPanel>
            </AccordionItem>
          )}
        </Accordion>
      </div>
      {isDone && (
        <footer>
          <p>Read your code again, then go on.</p>
          {onNext && (
            <Button className="button primary" onClick={onNext}>
              Next kata
              <ArrowRight aria-hidden="true" />
            </Button>
          )}
        </footer>
      )}
    </section>
  );
}
