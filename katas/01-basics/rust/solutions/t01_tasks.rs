// API: tokio::join! · tokio::spawn · JoinHandle (.await, abort) · time::sleep
use std::time::Duration;
use tokio::time::sleep;

// given
pub async fn fetch(name: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("<{name}>")
}

/// fetch("a", 100) THEN fetch("b", 100), joined together: 200 ms.
pub async fn one_by_one() -> String {
    let a = fetch("a", 100).await;
    let b = fetch("b", 100).await;
    a + &b
}

/// The same two at the same time: 100 ms, in one task.
pub async fn together() -> String {
    let (a, b) = tokio::join!(fetch("a", 100), fetch("b", 100));
    a + &b
}

/// Any number of 100 ms fetches, one task per name. Keeps the input order.
pub async fn fetch_all(names: Vec<String>) -> Vec<String> {
    let handles: Vec<_> = names
        .into_iter()
        .map(|name| tokio::spawn(async move { fetch(&name, 100).await }))
        .collect();
    let mut results = Vec::new();
    for handle in handles {
        results.push(handle.await.unwrap());
    }
    results
}

/// Runs `work` in a task: None if it panicked (the JoinHandle returns Err).
pub async fn survive(work: fn() -> i32) -> Option<i32> {
    tokio::spawn(async move { work() }).await.ok()
}
