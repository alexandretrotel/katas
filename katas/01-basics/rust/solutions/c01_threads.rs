// API: thread::spawn · JoinHandle::join · move · thread::scope
use std::thread;

/// Computes `work(n)` for each n, each one in its own thread. Keeps the input order.
/// Be careful: start ALL the threads before the first join.
pub fn parallel_map(numbers: Vec<u64>, work: fn(u64) -> u64) -> Vec<u64> {
    let handles: Vec<_> = numbers
        .into_iter()
        .map(|n| thread::spawn(move || work(n)))
        .collect();
    handles.into_iter().map(|h| h.join().unwrap()).collect()
}

/// Adds up the two halves in two threads, without a copy or an Arc:
/// thread::scope lets you borrow `numbers`.
pub fn sum_halves(numbers: &[u64]) -> u64 {
    let (left, right) = numbers.split_at(numbers.len() / 2);
    thread::scope(|s| {
        let left = s.spawn(|| left.iter().sum::<u64>());
        let right = s.spawn(|| right.iter().sum::<u64>());
        left.join().unwrap() + right.join().unwrap()
    })
}

/// Runs `work` in a thread: Some(result), or None if it panicked.
pub fn survive(work: fn() -> i32) -> Option<i32> {
    thread::spawn(work).join().ok()
}
