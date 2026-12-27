import { useEffect, useEffectEvent, useRef, useState } from "react";

import { deleteAnswer, saveAnswer } from "./api.ts";

const SAVE_DELAY = 500;

export function useAnswer(id: string, first: string) {
  const code = useRef(first);
  const timer = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState("");

  function save(): void {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    saveAnswer(id, code.current).then(
      () => setStatus("Saved"),
      () => setStatus("Not saved"),
    );
  }

  function change(value: string): void {
    code.current = value;
    setStatus("Saving…");
    clearTimeout(timer.current);
    timer.current = window.setTimeout(save, SAVE_DELAY);
  }

  async function reset(original: string): Promise<void> {
    clearTimeout(timer.current);
    timer.current = undefined;
    await deleteAnswer(id);
    code.current = original;
    setStatus("");
  }

  const onLeave = useEffectEvent(save);
  useEffect(() => {
    const leave = () => onLeave();
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, []);
  useEffect(
    () => () => {
      if (timer.current === undefined) return;
      clearTimeout(timer.current);
      saveAnswer(id, code.current).catch(() => {});
    },
    [id],
  );

  return { code, status, save, change, reset };
}
