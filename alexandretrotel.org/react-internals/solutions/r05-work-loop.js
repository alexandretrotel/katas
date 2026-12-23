// Article: The render phase (The work loop)
// A fiber: { name, flags, subtreeFlags, child, sibling, return }

// given
export function createFiber(name, flags = 0, children = []) {
  const fiber = { name, flags, subtreeFlags: 0, child: null, sibling: null, return: null };
  children.forEach((child, i) => {
    child.return = fiber;
    child.sibling = children[i + 1] ?? null;
  });
  fiber.child = children[0] ?? null;
  return fiber;
}

// Moves the flags up: for each direct child, add (|=) its flags
// AND its subtreeFlags to fiber.subtreeFlags.
export function completeWork(fiber) {
  for (let child = fiber.child; child; child = child.sibling) {
    fiber.subtreeFlags |= child.subtreeFlags | child.flags;
  }
}

// Walks the tree WITHOUT recursion, and returns ["begin App", "begin Header", "complete Header", ...].
//  - on the way down: "begin", then go to child
//  - no child: completeWork + "complete", then go to sibling
//  - no sibling: go up to return, which is now complete too
export function workLoop(root) {
  const log = [];
  let fiber = root;
  while (fiber) {
    log.push(`begin ${fiber.name}`);
    if (fiber.child) {
      fiber = fiber.child;
      continue;
    }
    while (fiber) {
      completeWork(fiber);
      log.push(`complete ${fiber.name}`);
      if (fiber.sibling) {
        fiber = fiber.sibling;
        break;
      }
      fiber = fiber.return;
    }
  }
  return log;
}
