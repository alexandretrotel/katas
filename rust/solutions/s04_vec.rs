// API: sort_by · sort_by_key · truncate · retain · dedup · windows · chunks · binary_search · drain · first / last

/// The `n` biggest, from the biggest to the smallest.
pub fn top(mut scores: Vec<i32>, n: usize) -> Vec<i32> {
    scores.sort_by(|a, b| b.cmp(a));
    scores.truncate(n);
    scores
}

/// Sorts the words from the shortest to the longest, in place.
pub fn sort_by_length(words: &mut Vec<String>) {
    words.sort_by_key(|w| w.len());
}

/// Removes the negative numbers, in place.
pub fn remove_negatives(numbers: &mut Vec<i32>) {
    numbers.retain(|n| *n >= 0);
}

/// Removes the duplicates (you do not need to keep the order, the result is sorted).
pub fn unique(mut numbers: Vec<i32>) -> Vec<i32> {
    numbers.sort();
    numbers.dedup();
    numbers
}

/// Difference between neighbors: [1, 4, 9] → [3, 5]
pub fn deltas(numbers: &[i32]) -> Vec<i32> {
    numbers.windows(2).map(|w| w[1] - w[0]).collect()
}

/// Groups of `size`: [1, 2, 3], 2 → [[1, 2], [3]]
pub fn batches(numbers: &[i32], size: usize) -> Vec<Vec<i32>> {
    numbers.chunks(size).map(|c| c.to_vec()).collect()
}

/// Search in O(log n) in a slice that is already sorted.
pub fn contains_sorted(sorted: &[i32], target: i32) -> bool {
    sorted.binary_search(&target).is_ok()
}

/// Removes and returns the first `n` items (n <= len).
pub fn take_first(queue: &mut Vec<i32>, n: usize) -> Vec<i32> {
    queue.drain(..n).collect()
}
