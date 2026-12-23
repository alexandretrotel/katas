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
    todo!()
}

/// The same two at the same time: 100 ms, in one task.
pub async fn together() -> String {
    todo!()
}

/// Any number of 100 ms fetches, one task per name. Keeps the input order.
pub async fn fetch_all(names: Vec<String>) -> Vec<String> {
    todo!()
}

/// Runs `work` in a task: None if it panicked (the JoinHandle returns Err).
pub async fn survive(work: fn() -> i32) -> Option<i32> {
    todo!()
}
