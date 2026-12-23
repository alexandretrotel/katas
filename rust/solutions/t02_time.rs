// API: time::timeout · tokio::select! · time::interval (tick) · sleep
use std::future::Future;
use std::time::Duration;
use tokio::time::{interval, sleep, timeout};

/// The result of `work`, or None if it takes more than `ms`.
pub async fn at_most<F: Future<Output = String>>(work: F, ms: u64) -> Option<String> {
    timeout(Duration::from_millis(ms), work).await.ok()
}

/// The first of the two that ends; the other one is dropped. With select!
pub async fn fastest<A, B>(a: A, b: B) -> String
where
    A: Future<Output = String>,
    B: Future<Output = String>,
{
    tokio::select! {
        result = a => result,
        result = b => result,
    }
}

/// Calls `attempt` with the try number (1, 2, ...) until Ok, at most `max` times.
/// Waits 100 ms between two tries. Returns the last Err if they all fail. (max >= 1)
pub async fn retry(max: u32, attempt: fn(u32) -> Result<String, String>) -> Result<String, String> {
    let mut number = 1;
    loop {
        match attempt(number) {
            Err(_) if number < max => sleep(Duration::from_millis(100)).await,
            result => return result,
        }
        number += 1;
    }
}

/// Waits for `n` ticks of an interval of `ms`. Good to know: the first tick comes right away.
pub async fn wait_ticks(n: u32, ms: u64) {
    let mut timer = interval(Duration::from_millis(ms));
    for _ in 0..n {
        timer.tick().await;
    }
}
