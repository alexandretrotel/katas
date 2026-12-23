use intermediate_rust::k08_worker_pool::*;
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::{Mutex, mpsc};
use tokio::time::{Instant, timeout};

fn jobs(list: &[u64]) -> Jobs {
    let (tx, rx) = mpsc::channel(8);
    for job in list {
        tx.try_send(*job).unwrap();
    }
    Arc::new(Mutex::new(rx))
}
#[tokio::test]
async fn test_next_job() {
    let jobs = jobs(&[5]);
    assert_eq!(next_job(&jobs).await, Some(5));
    assert_eq!(next_job(&jobs).await, None);
}
#[tokio::test(start_paused = true)]
async fn test_worker() {
    let (tx, mut rx) = mpsc::channel(8);
    worker(jobs(&[1, 2]), tx).await;
    assert_eq!(
        (rx.recv().await, rx.recv().await, rx.recv().await),
        (Some(2), Some(4), None)
    );
}
#[tokio::test(start_paused = true)]
async fn test_run_pool() {
    let start = Instant::now();
    let pool = run_pool(vec![4, 3, 2, 1], 2);
    let results = timeout(Duration::from_secs(60), pool)
        .await
        .expect("the pool never ends");
    assert_eq!(results, [2, 4, 6, 8]);
    assert_eq!(
        start.elapsed().as_millis() / 100,
        2,
        "4 jobs of 100 ms with 2 workers = 200 ms"
    );
}
