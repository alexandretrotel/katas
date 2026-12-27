import { Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress";
import { Check, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { describe, type Kata } from "./names.ts";
import { ThemeControl } from "./theme.tsx";

const levels = Map.groupBy(
  Map.groupBy(KATAS, (kata) => describe(kata).folder),
  ([, [first]]) => describe(first!).level,
);

type Props = { done: string[]; current: Kata | undefined; onNavigate?: () => void };

export function Sidebar({ done, current, onNavigate }: Props) {
  const folder = current && describe(current).folder;
  const [open, setOpen] = useState<string[]>([]);
  const [lastFolder, setLastFolder] = useState<string>();
  if (folder && folder !== lastFolder) {
    setLastFolder(folder);
    if (!open.includes(folder)) setOpen([...open, folder]);
  }

  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    nav.current?.querySelector("[aria-current=page]")?.scrollIntoView({ block: "nearest" });
  }, [current]);

  return (
    <div className="side">
      <nav ref={nav} className="sidebar" aria-label="Katas">
        <div className="brand">
          <span className="mark" lang="ja" aria-hidden="true">
            型
          </span>
          <span>Katas</span>
          <span className="count">
            {done.length} / {KATAS.length}
          </span>
        </div>
        <Progress value={done.length} max={KATAS.length} aria-label="Katas done">
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>

        <Accordion multiple value={open} onValueChange={setOpen}>
          {[...levels].map(([level, folders]) => (
            <section key={level}>
              <h2>{level}</h2>
              {folders.map(([id, katas]) => (
                <AccordionItem key={id} value={id}>
                  <AccordionHeader>
                    <AccordionTrigger>
                      <ChevronRight className="chevron" aria-hidden="true" />
                      {describe(katas[0]!).topic}
                      <span className="count">
                        {katas.filter((kata) => done.includes(kata.id)).length}/{katas.length}
                      </span>
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionPanel>
                    <ul>
                      {katas.map((kata) => (
                        <li key={kata.id}>
                          <Link to="/$" params={{ _splat: kata.id }} onClick={onNavigate}>
                            {done.includes(kata.id) ? (
                              <Check className="dot done" role="img" aria-label="Done" />
                            ) : (
                              <span className="dot" />
                            )}
                            {describe(kata).title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </section>
          ))}
        </Accordion>
      </nav>
      <ThemeControl />
    </div>
  );
}
