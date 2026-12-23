// Article: The render phase (Lanes)
// API: binary operators | & ~ and -x

export const NoLanes = 0b0000;
export const SyncLane = 0b0010;
export const DefaultLane = 0b0010_0000;
export const TransitionLane = 0b1000_0000;

// Joins two sets of lanes.
export function mergeLanes(a: number, b: number): number {
  return a | b;
}

// Does `set` contain at least one of the `lanes`?
export function includesSomeLane(set: number, lanes: number): boolean {
  return (set & lanes) !== NoLanes;
}

// Removes `lanes` from `set`.
export function removeLanes(set: number, lanes: number): number {
  return set & ~lanes;
}

// The most urgent lane: the 1 bit that is the most to the right.
export function getHighestPriorityLane(lanes: number): number {
  return lanes & -lanes;
}

// Empties the set, from the most urgent lane to the least urgent.
// 0b1010_0010 → [SyncLane, DefaultLane, TransitionLane]
export function renderOrder(lanes: number): number[] {
  const order: number[] = [];
  while (lanes !== NoLanes) {
    const lane = getHighestPriorityLane(lanes);
    order.push(lane);
    lanes = removeLanes(lanes, lane);
  }
  return order;
}
