// API: task::spawn_blocking · task::yield_now · std::sync::Mutex or tokio::sync::Mutex?
// Rule: never block a Tokio thread. Same idea as the event loop in Node.
use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::task;

/// Runs a blocking function in the special pool, and waits for its result.
pub async fn compute(work: fn() -> u64) -> u64 {
    task::spawn_blocking(work).await.unwrap()
}

/// Adds up the numbers, but gives control back to the runtime every `size` items (yield_now).
pub async fn sum_politely(numbers: &[u64], size: usize) -> u64 {
    let mut total = 0;
    for chunk in numbers.chunks(size) {
        total += chunk.iter().sum::<u64>();
        task::yield_now().await;
    }
    total
}

/// Adds 1 to the counter, then waits 10 ms. You must release the std lock
/// BEFORE the .await (small block { }), or the future is not Send.
pub async fn record(counter: Arc<Mutex<u32>>) {
    {
        *counter.lock().unwrap() += 1;
    }
    tokio::time::sleep(Duration::from_millis(10)).await;
}

/// Same thing with the Tokio Mutex, which you can keep during an .await:
/// take the lock, wait 10 ms, add 1. Useful when the wait is part of the work.
pub async fn record_slowly(counter: Arc<tokio::sync::Mutex<u32>>) {
    let mut count = counter.lock().await;
    tokio::time::sleep(Duration::from_millis(10)).await;
    *count += 1;
}
