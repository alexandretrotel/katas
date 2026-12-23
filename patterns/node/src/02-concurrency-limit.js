// API: Promise.all · Promise.allSettled · array.entries() (an iterator that several loops can share) · Array.from({ length })

// Calls fn(item) for each item, but never more than `limit` at the same time.
// Returns the results in the order of the items.
// Idea: start `limit` workers. Each one takes the next item from the SAME iterator until it is empty.
export async function mapLimit(items, limit, fn) {
  throw new Error("TODO");
}

// Cuts an array into groups of `size`: ([1, 2, 3], 2) → [[1, 2], [3]]
export function chunk(items, size) {
  throw new Error("TODO");
}

// Runs all the promises to the end, even if some of them fail.
// → { values: [...], errors: [...] }
export async function settle(promises) {
  throw new Error("TODO");
}
