// API: Promise.all · Promise.allSettled · array.entries() (an iterator that several loops can share) · Array.from({ length })

// Calls fn(item) for each item, but never more than `limit` at the same time.
// Returns the results in the order of the items.
// Idea: start `limit` workers. Each one takes the next item from the SAME iterator until it is empty.
export async function mapLimit(items, limit, fn) {
  const results = [];
  const entries = items.entries();
  const worker = async () => {
    for (const [index, item] of entries) results[index] = await fn(item);
  };
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

// Cuts an array into groups of `size`: ([1, 2, 3], 2) → [[1, 2], [3]]
export function chunk(items, size) {
  const groups = [];
  for (let i = 0; i < items.length; i += size) groups.push(items.slice(i, i + size));
  return groups;
}

// Runs all the promises to the end, even if some of them fail.
// → { values: [...], errors: [...] }
export async function settle(promises) {
  const results = await Promise.allSettled(promises);
  return {
    values: results.filter((r) => r.status === "fulfilled").map((r) => r.value),
    errors: results.filter((r) => r.status === "rejected").map((r) => r.reason),
  };
}
