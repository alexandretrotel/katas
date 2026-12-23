// API: task::JoinSet (spawn, join_next) · sync::Semaphore (acquire_owned) · Arc
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::Semaphore;
use tokio::task::JoinSet;
use tokio::time::sleep;

// given
pub async fn download(id: u64) -> u64 {
    sleep(Duration::from_millis(id * 100)).await;
    id
}

/// Starts download for each id with a JoinSet, and returns the ids in the order they FINISH.
pub async fn as_completed(ids: Vec<u64>) -> Vec<u64> {
    let mut tasks = JoinSet::new();
    for id in ids {
        tasks.spawn(download(id));
    }
    let mut done = Vec::new();
    while let Some(result) = tasks.join_next().await {
        done.push(result.unwrap());
    }
    done
}

/// Runs download(1) `n` times, but never more than `limit` at the same time.
/// Each task takes a permit from the Semaphore and keeps it during its download.
pub async fn limited(n: usize, limit: usize) {
    let permits = Arc::new(Semaphore::new(limit));
    let mut tasks = JoinSet::new();
    for _ in 0..n {
        let permits = Arc::clone(&permits);
        tasks.spawn(async move {
            let _permit = permits.acquire_owned().await.unwrap();
            download(1).await;
        });
    }
    tasks.join_all().await;
}
