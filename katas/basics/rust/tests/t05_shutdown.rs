use basics_rust::t05_shutdown::*;
use std::time::Duration;
use tokio::sync::{Notify, mpsc, watch};
use tokio::time::{sleep, timeout};

#[tokio::test(start_paused = true)]
async fn test_worker_stop() {
    let (jobs, rx) = mpsc::channel(8);
    let (stop, stopped) = watch::channel(false);
    let worker = tokio::spawn(worker(rx, stopped));
    for job in 1..=3 {
        let _ = jobs.send(job).await;
    }
    sleep(Duration::from_millis(10)).await;
    let _ = stop.send(true);
    let done = timeout(Duration::from_secs(1), worker)
        .await
        .expect("the worker does not stop");
    assert_eq!(done.unwrap(), [1, 2, 3]);
}
#[tokio::test(start_paused = true)]
async fn test_worker_closed() {
    let (jobs, rx) = mpsc::channel::<u32>(8);
    let (_stop, stopped) = watch::channel(false);
    drop(jobs);
    assert_eq!(worker(rx, stopped).await, []);
}
#[tokio::test]
async fn test_announce() {
    assert_eq!(announce("hello").await, ("hello".into(), "hello".into()));
}
#[tokio::test(start_paused = true)]
async fn test_wait_signal() {
    let signal = Notify::new();
    assert!(
        timeout(Duration::from_millis(50), wait_signal(&signal))
            .await
            .is_err()
    );
    signal.notify_one();
    assert_eq!(wait_signal(&signal).await, "go");
}
