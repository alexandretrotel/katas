use basics_rust::t04_limits::*;
use tokio::time::Instant;

#[tokio::test(start_paused = true)]
async fn test_as_completed() {
    let start = Instant::now();
    assert_eq!(as_completed(vec![3, 1, 2]).await, [1, 2, 3]);
    assert_eq!(start.elapsed().as_millis() / 100, 3);
}
#[tokio::test(start_paused = true)]
async fn test_limited() {
    let start = Instant::now();
    limited(6, 2).await;
    assert_eq!(
        start.elapsed().as_millis() / 100,
        3,
        "6 jobs of 100 ms, 2 at a time = 300 ms"
    );
}
