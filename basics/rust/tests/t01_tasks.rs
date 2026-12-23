use basics_rust::t01_tasks::*;
use tokio::time::Instant;

// start_paused: the Tokio clock moves forward by itself, with no real wait.
#[tokio::test(start_paused = true)]
async fn test_one_by_one() {
    let start = Instant::now();
    assert_eq!(one_by_one().await, "<a><b>");
    assert_eq!(start.elapsed().as_millis() / 100, 2);
}
#[tokio::test(start_paused = true)]
async fn test_together() {
    let start = Instant::now();
    assert_eq!(together().await, "<a><b>");
    assert_eq!(start.elapsed().as_millis() / 100, 1);
}
#[tokio::test(start_paused = true)]
async fn test_fetch_all() {
    let start = Instant::now();
    let names = ["x", "y", "z"].map(String::from).to_vec();
    assert_eq!(fetch_all(names).await, ["<x>", "<y>", "<z>"]);
    assert_eq!(start.elapsed().as_millis() / 100, 1);
}
#[tokio::test]
async fn test_survive() {
    assert_eq!(survive(|| 7).await, Some(7));
    assert_eq!(survive(|| panic!("the test panics on purpose")).await, None);
}
