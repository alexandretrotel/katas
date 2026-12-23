use basics_rust::t06_blocking::*;
use std::sync::atomic::{AtomicU32, Ordering};
use std::sync::{Arc, Mutex};
use std::time::Duration;

#[tokio::test]
async fn test_compute() {
    let ticks = Arc::new(AtomicU32::new(0));
    let ticker = tokio::spawn({
        let ticks = ticks.clone();
        async move {
            loop {
                tokio::time::sleep(Duration::from_millis(5)).await;
                ticks.fetch_add(1, Ordering::Relaxed);
            }
        }
    });
    let slow = || {
        std::thread::sleep(Duration::from_millis(100));
        7
    };
    assert_eq!(compute(slow).await, 7);
    ticker.abort();
    assert!(ticks.load(Ordering::Relaxed) > 0, "the runtime was blocked");
}
#[tokio::test]
async fn test_sum_politely() {
    let turns = Arc::new(AtomicU32::new(0));
    tokio::spawn({
        let turns = turns.clone();
        async move {
            loop {
                turns.fetch_add(1, Ordering::Relaxed);
                tokio::task::yield_now().await;
            }
        }
    });
    assert_eq!(sum_politely(&[1; 100], 10).await, 100);
    assert!(
        turns.load(Ordering::Relaxed) >= 5,
        "the other tasks could not move forward"
    );
}
#[tokio::test]
async fn test_record() {
    let counter = Arc::new(Mutex::new(0));
    let tasks: Vec<_> = (0..5)
        .map(|_| tokio::spawn(record(counter.clone())))
        .collect();
    for task in tasks {
        task.await.unwrap();
    }
    assert_eq!(*counter.lock().unwrap(), 5);
}
#[tokio::test]
async fn test_record_slowly() {
    let counter = Arc::new(tokio::sync::Mutex::new(0));
    tokio::join!(
        record_slowly(counter.clone()),
        record_slowly(counter.clone())
    );
    assert_eq!(*counter.lock().await, 2);
}
