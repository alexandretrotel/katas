import type { EditorView } from "@codemirror/view";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import { DrawerTrigger } from "@ui-sdk/react/drawer";
import { Resizable, ResizableHandle, ResizablePanel } from "@ui-sdk/react/resizable";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { Toggle } from "@ui-sdk/react/toggle";
import {
  BookOpen,
  BookOpenCheck,
  CodeXml,
  ListChecks,
  LoaderCircle,
  Menu,
  Play,
} from "lucide-react";
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { isPassed } from "../../cli/reporters/print.ts";
import type { RunResult } from "../shared.ts";
import { runAnswer } from "./api.ts";
import { DocsPanel } from "./docs-panel.tsx";
import type { KataDocs } from "./docs.ts";
import { Editor } from "./editor.tsx";
import { formatEditor } from "./format.ts";
import { describe, type Kata } from "./names.ts";
import { ResetButton } from "./reset-button.tsx";
import { loadSolution } from "./sources.ts";
import { StatusBar } from "./status-bar.tsx";
import type { TestSource } from "./test-source.ts";
import { TestsPanel } from "./tests-panel.tsx";
import { useAnswer } from "./use-answer.ts";
import { useNarrow } from "./use-narrow.ts";

const SHORTCUT = /Mac|iP/.test(navigator.platform) ? "⌘S" : "Ctrl S";

type Props = {
  kata: Kata;
  original: string;
  answer: string | null;
  docs: KataDocs | undefined;
  tests: { tests: TestSource[]; shared: string };
  hints: string[];
  done: string[];
};

export function KataPage({ kata, original, answer, docs, tests, hints, done }: Props) {
  const navigate = useNavigate();
  const router = useRouter();
  const isNarrow = useNarrow();
  const { code, status, save, change, reset } = useAnswer(kata.id, answer ?? original);
  const editor = useRef<EditorView>(null);
  const [errors, setErrors] = useState(0);
  const [tab, setTab] = useState("code");
  const [version, setVersion] = useState(0);
  const [solution, setSolution] = useState<string>();
  const [result, setResult] = useState<RunResult>();
  const [running, setRunning] = useState(false);

  const { level, topic, title } = describe(kata);
  const index = KATAS.indexOf(kata);
  const next = [...KATAS.slice(index + 1), ...KATAS.slice(0, index)].find(
    ({ id }) => !done.includes(id),
  );

  async function run(): Promise<void> {
    if (running) return;
    setRunning(true);
    setTab("tests");
    try {
      if (editor.current) await formatEditor(editor.current, kata.id);
      save();
      const newResult = await runAnswer(kata.id, code.current);
      setResult(newResult);
      if (newResult.tests?.every(isPassed))
        await router.invalidate({ filter: ({ routeId }) => routeId === "__root__" });
    } catch (error) {
      setResult({ error: (error as Error).message });
    } finally {
      setRunning(false);
    }
  }

  async function startAgain(): Promise<void> {
    try {
      await reset(original);
    } catch (error) {
      setResult({ error: (error as Error).message });
      return;
    }
    setResult(undefined);
    setTab("code");
    setSolution(undefined);
    setVersion(version + 1);
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (!(event.metaKey || event.ctrlKey) || event.key !== "s") return;
    event.preventDefault();
    void run();
  });
  useEffect(() => {
    const key = (event: KeyboardEvent) => onKey(event);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const header = (
    <header>
      {isNarrow && (
        <DrawerTrigger className="button ghost" aria-label="All the katas">
          <Menu aria-hidden="true" />
        </DrawerTrigger>
      )}
      <h1>
        <span className="crumb">
          {level} / {topic} /
        </span>{" "}
        {title}
      </h1>
      <ResetButton onReset={startAgain} />
      <Toggle
        className="button ghost"
        pressed={solution !== undefined}
        onPressedChange={async (pressed) => {
          setSolution(pressed ? await loadSolution(kata.file) : undefined);
          setTab("code");
        }}
      >
        <BookOpenCheck aria-hidden="true" />
        <span className="label">Solution</span>
      </Toggle>
      <Button className="button primary" onClick={run} aria-busy={running}>
        <span className="run-icon">
          <Play aria-hidden="true" />
          <LoaderCircle aria-hidden="true" />
        </span>
        Run
        <kbd>{SHORTCUT}</kbd>
      </Button>
    </header>
  );

  const codePanel = (
    <>
      <div className="code" hidden={solution !== undefined}>
        <Editor
          key={version}
          file={kata.file}
          code={code.current}
          onChange={change}
          onErrorCount={setErrors}
          view={editor}
        />
      </div>
      {solution !== undefined && (
        <div className="code">
          <Editor file={kata.file} code={solution} readOnly />
        </div>
      )}
      <StatusBar file={kata.file} errors={errors} saved={status} view={editor} />
    </>
  );

  const docsPanel = <DocsPanel docs={docs} file={kata.file} />;

  const testsPanel = (
    <TestsPanel
      file={kata.file}
      {...tests}
      hints={hints}
      result={result}
      running={running}
      onNext={next && (() => navigate({ to: "/$", params: { _splat: next.id } }))}
    />
  );

  if (isNarrow)
    return (
      <Tabs
        className="phone"
        render={<main />}
        value={tab}
        onValueChange={(value) => setTab(value ?? "code")}
      >
        {header}
        <TabsPanel value="code" keepMounted>
          <section className="card" aria-label="Editor">
            {codePanel}
          </section>
        </TabsPanel>
        <TabsPanel value="docs">{docsPanel}</TabsPanel>
        <TabsPanel value="tests" keepMounted>
          {testsPanel}
        </TabsPanel>
        <TabsList aria-label="Panels">
          <TabsTab value="code">
            <CodeXml aria-hidden="true" />
            Code
          </TabsTab>
          <TabsTab value="docs">
            <BookOpen aria-hidden="true" />
            Docs
          </TabsTab>
          <TabsTab value="tests">
            <ListChecks aria-hidden="true" />
            Tests
          </TabsTab>
        </TabsList>
      </Tabs>
    );

  return (
    <main>
      <Resizable orientation="horizontal" autoSaveId="katas-wide">
        <ResizablePanel id="editor" defaultSize={60} minSize={30}>
          <section className="card" aria-label="Editor">
            {header}
            {codePanel}
          </section>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize the editor" />
        <ResizablePanel id="side" minSize={25}>
          <Resizable orientation="vertical" autoSaveId="katas-side">
            <ResizablePanel id="docs" defaultSize={58} minSize={15}>
              {docsPanel}
            </ResizablePanel>
            <ResizableHandle aria-label="Resize the docs" />
            <ResizablePanel id="tests" minSize={20}>
              {testsPanel}
            </ResizablePanel>
          </Resizable>
        </ResizablePanel>
      </Resizable>
    </main>
  );
}
