// API: createContext · useContext · useState
// Compound components: small parts that share a state with context. Radix and shadcn/ui work like this.
//   <Tabs defaultValue="a">
//     <Tab value="a">First</Tab> <Tab value="b">Second</Tab>
//     <Panel value="a">...</Panel> <Panel value="b">...</Panel>
//   </Tabs>
import { createContext, useContext, useState } from "react";

const TabsContext = createContext(null);

// Keeps the selected value, and shares { selected, select } with its children.
export function Tabs({ defaultValue, children }) {
  throw new Error("TODO");
}

// The value of the context. Outside of <Tabs>, throws Error("Use this inside <Tabs>").
export function useTabs() {
  throw new Error("TODO");
}

// <button role="tab" aria-selected={true or false}>. A click selects its value.
export function Tab({ value, children }) {
  throw new Error("TODO");
}

// <div role="tabpanel">, only when its value is selected.
export function Panel({ value, children }) {
  throw new Error("TODO");
}
