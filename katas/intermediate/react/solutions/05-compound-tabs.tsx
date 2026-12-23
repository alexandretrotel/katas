// API: createContext · useContext · useState
// Compound components: small parts that share a state with context. Radix and shadcn/ui work like this.
//   <Tabs defaultValue="a">
//     <Tab value="a">First</Tab> <Tab value="b">Second</Tab>
//     <Panel value="a">...</Panel> <Panel value="b">...</Panel>
//   </Tabs>
import { createContext, type ReactNode, useContext, useState } from "react";

type TabsState = { selected: string; select: (value: string) => void };
const TabsContext = createContext<TabsState | null>(null);

// Keeps the selected value, and shares { selected, select } with its children.
export function Tabs({
  defaultValue,
  children,
}: {
  defaultValue: string;
  children: ReactNode;
}): ReactNode {
  const [selected, select] = useState(defaultValue);
  return <TabsContext value={{ selected, select }}>{children}</TabsContext>;
}

// The value of the context. Outside of <Tabs>, throws Error("Use this inside <Tabs>").
export function useTabs(): TabsState {
  const tabs = useContext(TabsContext);
  if (!tabs) throw new Error("Use this inside <Tabs>");
  return tabs;
}

// <button role="tab" aria-selected={true or false}>. A click selects its value.
export function Tab({ value, children }: { value: string; children: ReactNode }): ReactNode {
  const { selected, select } = useTabs();
  return (
    <button role="tab" aria-selected={selected === value} onClick={() => select(value)}>
      {children}
    </button>
  );
}

// <div role="tabpanel">, only when its value is selected.
export function Panel({ value, children }: { value: string; children: ReactNode }): ReactNode {
  const { selected } = useTabs();
  return selected === value ? <div role="tabpanel">{children}</div> : null;
}
