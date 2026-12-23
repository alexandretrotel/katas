// Article: The render phase (The work loop)

export type Fiber = {
  name: string;
  flags: number;
  subtreeFlags: number;
  child: Fiber | null;
  sibling: Fiber | null;
  return: Fiber | null;
};

// given
export function createFiber(name: string, flags = 0, children: Fiber[] = []): Fiber {
  const fiber: Fiber = { name, flags, subtreeFlags: 0, child: null, sibling: null, return: null };
  children.forEach((child, i) => {
    child.return = fiber;
    child.sibling = children[i + 1] ?? null;
  });
  fiber.child = children[0] ?? null;
  return fiber;
}

// Moves the flags up: for each direct child, add (|=) its flags
// AND its subtreeFlags to fiber.subtreeFlags.
export function completeWork(fiber: Fiber): void {
  throw new Error("TODO");
}

// Walks the tree WITHOUT recursion, and returns ["begin App", "begin Header", "complete Header", ...].
//  - on the way down: "begin", then go to child
//  - no child: completeWork + "complete", then go to sibling
//  - no sibling: go up to return, which is now complete too
export function workLoop(root: Fiber): string[] {
  throw new Error("TODO");
}
