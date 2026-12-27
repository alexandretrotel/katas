import { Outlet } from "@tanstack/react-router";
import { Drawer, DrawerBackdrop, DrawerContent } from "@ui-sdk/react/drawer";
import { useState } from "react";

import type { Kata } from "./names.ts";
import { Sidebar } from "./sidebar.tsx";
import { useNarrow } from "./use-narrow.ts";

type Props = { done: string[]; current: Kata | undefined };

export function Layout({ done, current }: Props) {
  const isNarrow = useNarrow();
  const [open, setOpen] = useState(false);

  if (!isNarrow)
    return (
      <div className="app">
        <Sidebar done={done} current={current} />
        <Outlet />
      </div>
    );
  return (
    <Drawer side="left" open={open} onOpenChange={setOpen}>
      <Outlet />
      <DrawerBackdrop />
      <DrawerContent aria-label="All the katas" initialFocus="content">
        <Sidebar done={done} current={current} onNavigate={() => setOpen(false)} />
      </DrawerContent>
    </Drawer>
  );
}
