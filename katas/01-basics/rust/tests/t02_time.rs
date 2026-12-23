use basics_rust::t02_time::*;
use std::time::Duration;
use tokio::time::{Instant, sleep};

async fn after(ms: u64, text: &str) -> String {
    sleep(Duration::from_millis(ms)).await;
    text.to_string()
}
#[tokio::test(start_paused = true)]
async fn test_at_most() {
    assert_eq!(at_most(after(50, "ok"), 100).await.as_deref(), Some("ok"));
    assert_eq!(at_most(after(500, "ok"), 100).await, None);
}
#[tokio::test(start_paused = true)]
async fn test_fastest() {
    assert_eq!(fastest(after(500, "slow"), after(50, "fast")).await, "fast");
    assert_eq!(fastest(after(50, "fast"), after(500, "slow")).await, "fast");
}
#[tokio::test(start_paused = true)]
async fn test_retry() {
    let start = Instant::now();
    let third = |n| {
        if n == 3 {
            Ok("ok".to_string())
        } else {
            Err(format!("failure {n}"))
        }
    };
    assert_eq!(retry(5, third).await, Ok("ok".into()));
    assert_eq!(start.elapsed().as_millis() / 100, 2);
    assert_eq!(retry(2, third).await, Err("failure 2".into()));
}
#[tokio::test(start_paused = true)]
async fn test_wait_ticks() {
    let start = Instant::now();
    wait_ticks(3, 100).await;
    assert_eq!(start.elapsed().as_millis() / 100, 2);
}
