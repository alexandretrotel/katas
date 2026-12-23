// API: useState · setState(value) · setState((old) => new) · onClick · onChange
import { type ReactNode, useState } from "react";

// A <button> that shows the count, from 0. Each click adds 1.
export function Counter(): ReactNode {
  throw new Error("TODO");
}

// A <button> that adds 3 with THREE calls to setCount. Why does count + 1 not work here?
export function PlusThree(): ReactNode {
  throw new Error("TODO");
}

// A <button> with the text "Show" or "Hide". When it is open, `children` appear after it.
export function Details({ children }: { children: ReactNode }): ReactNode {
  throw new Error("TODO");
}

// A controlled <input> (value + onChange) and a <p> with "2/10":
// the number of characters, and `max`.
export function LimitedInput({ max }: { max: number }): ReactNode {
  throw new Error("TODO");
}
