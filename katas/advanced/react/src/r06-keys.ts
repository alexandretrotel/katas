// Article: The render phase (how React compares lists)
// API: Set (has) · Map (get) · filter

// Compares the keys of two renders: { kept, added, removed }.
// kept and added follow the order of newKeys, removed follows oldKeys.
export function diffKeys(
  oldKeys: string[],
  newKeys: string[],
): { kept: string[]; added: string[]; removed: string[] } {
  throw new Error("TODO");
}

// With key={index}, the keys are the positions. Returns the items that React
// thinks have changed: their value is not the same as the old one at that position.
// (["a", "b"], ["z", "a", "b"]) → ["z", "a", "b"]: everything changed!
export function changedWithIndexKeys<T>(oldItems: T[], newItems: T[]): T[] {
  throw new Error("TODO");
}

// The keys whose DOM node React must move. Go through newKeys and keep
// lastPlaced, the biggest old index seen so far: if the old index of a key
// is smaller, it moves; if not, lastPlaced takes this index. Ignore new keys.
// (["a", "b", "c"], ["c", "a", "b"]) → ["a", "b"]
export function movedKeys(oldKeys: string[], newKeys: string[]): string[] {
  throw new Error("TODO");
}
