use basics_rust::s14_queues::*;
use std::cmp::Reverse;
use std::collections::{BinaryHeap, VecDeque};

#[test]
fn test_remember() {
    let mut history = VecDeque::new();
    for line in ["a", "b", "c"] {
        remember(&mut history, line, 2);
    }
    assert_eq!(history, ["b", "c"]);
}
#[test]
fn test_next_server() {
    let mut servers = VecDeque::from(["a".to_string(), "b".to_string()]);
    let order: Vec<_> = (0..3).filter_map(|_| next_server(&mut servers)).collect();
    assert_eq!(order, ["a", "b", "a"]);
    assert_eq!(next_server(&mut VecDeque::new()), None);
}
#[test]
fn test_by_priority() {
    assert_eq!(
        by_priority(vec![(1, "low"), (9, "high"), (5, "medium")]),
        ["high", "medium", "low"]
    );
}
#[test]
fn test_next_timer() {
    let mut timers = BinaryHeap::from([Reverse(30), Reverse(10), Reverse(20)]);
    assert_eq!(next_timer(&mut timers), Some(10));
    assert_eq!(next_timer(&mut timers), Some(20));
}
