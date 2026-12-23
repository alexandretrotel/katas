// API: useEffect(fn, deps) · the cleanup function
// An effect connects your component to something outside React.
import { type ReactNode, useEffect, useState } from "react";

// Shows nothing. Sets document.title to `title`, and again each time it changes.
export function PageTitle({ title }: { title: string }): ReactNode {
  throw new Error("TODO");
}

// A <p> with the seconds since the component appeared: 0, 1, 2...
// Use setInterval, and stop it in the cleanup.
export function Timer(): ReactNode {
  throw new Error("TODO");
}

// Calls onEscape when the user presses Escape anywhere on the page
// (window, "keydown"). Removes the listener in the cleanup.
export function EscapeListener({ onEscape }: { onEscape: () => void }): ReactNode {
  throw new Error("TODO");
}

// Calls connect(roomId), which returns a function to disconnect.
// When roomId changes: disconnect from the old room, then connect to the new one.
export function ChatRoom({
  roomId,
  connect,
}: {
  roomId: string;
  connect: (roomId: string) => () => void;
}): ReactNode {
  throw new Error("TODO");
}
