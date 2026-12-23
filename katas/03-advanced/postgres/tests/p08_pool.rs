use advanced_postgres::p08_pool::*;
use tokio::time::Instant;

#[tokio::test(start_paused = true)]
async fn test_new_and_opened() {
    assert_eq!(Pool::new(2).opened(), 0);
}
#[tokio::test(start_paused = true)]
async fn test_reuse() {
    let pool = Pool::new(10);
    assert_eq!((pool.query(1).await, pool.query(1).await), (1, 1));
    assert_eq!(pool.opened(), 1);
}
#[tokio::test(start_paused = true)]
async fn test_limit() {
    let pool = Pool::new(2);
    let start = Instant::now();
    tokio::join!(
        pool.query(100),
        pool.query(100),
        pool.query(100),
        pool.query(100)
    );
    assert_eq!(
        start.elapsed().as_millis() / 100,
        2,
        "4 queries of 100 ms on 2 connections = 200 ms"
    );
    assert_eq!(pool.opened(), 2);
}
