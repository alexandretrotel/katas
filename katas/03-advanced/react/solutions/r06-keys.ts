// Article: The render phase (how React compares lists)
// API: Set (has) · Map (get) · filter

// Compares the keys of two renders: { kept, added, removed }.
// kept and added follow the order of newKeys, removed follows oldKeys.
export function diffKeys(
  oldKeys: string[],
  newKeys: string[],
): { kept: string[]; added: string[]; removed: string[] } {
  const before = new Set(oldKeys);
  const after = new Set(newKeys);
  return {
    kept: newKeys.filter((key) => before.has(key)),
    added: newKeys.filter((key) => !before.has(key)),
    removed: oldKeys.filter((key) => !after.has(key)),
  };
}

// With key={index}, the keys are the positions. Returns the items that React
// thinks have changed: their value is not the same as the old one at that position.
// (["a", "b"], ["z", "a", "b"]) → ["z", "a", "b"]: everything changed!
export function changedWithIndexKeys<T>(oldItems: T[], newItems: T[]): T[] {
  return newItems.filter((item, i) => item !== oldItems[i]);
}

// The keys whose DOM node React must move. Go through newKeys and keep
// lastPlaced, the biggest old index seen so far: if the old index of a key
// is smaller, it moves; if not, lastPlaced takes this index. Ignore new keys.
// (["a", "b", "c"], ["c", "a", "b"]) → ["a", "b"]
export function movedKeys(oldKeys: string[], newKeys: string[]): string[] {
  const oldIndexes = new Map(oldKeys.map((key, i) => [key, i]));
  let lastPlaced = 0;
  return newKeys.filter((key) => {
    const oldIndex = oldIndexes.get(key);
    if (oldIndex === undefined) return false;
    if (oldIndex < lastPlaced) return true;
    lastPlaced = oldIndex;
    return false;
  });
}
