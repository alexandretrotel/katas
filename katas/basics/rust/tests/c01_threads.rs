use basics_rust::c01_threads::*;
use std::thread::sleep;
use std::time::{Duration, Instant};

#[test]
fn test_parallel_map() {
    let start = Instant::now();
    let slow_double = |n| {
        sleep(Duration::from_millis(100));
        n * 2
    };
    assert_eq!(parallel_map(vec![1, 2, 3, 4], slow_double), [2, 4, 6, 8]);
    assert!(
        start.elapsed() < Duration::from_millis(300),
        "the threads run one after the other"
    );
}
#[test]
fn test_sum_halves() {
    assert_eq!(sum_halves(&[1, 2, 3, 4, 5]), 15);
}
#[test]
fn test_survive() {
    assert_eq!(survive(|| 7), Some(7));
    assert_eq!(survive(|| panic!("the test panics on purpose")), None);
}
