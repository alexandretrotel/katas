use basics_rust::c04_atomics::*;
use std::collections::HashSet;
use std::sync::OnceLock;
use std::thread;

#[test]
fn test_next_id() {
    let handles: Vec<_> = (0..8).map(|_| thread::spawn(next_id)).collect();
    let ids: HashSet<u64> = handles.into_iter().map(|h| h.join().unwrap()).collect();
    assert_eq!(ids.len(), 8);
}
#[test]
fn test_stop_flag() {
    let flag = StopFlag::default();
    assert!(!flag.is_stopped());
    assert!(flag.stop());
    assert!(!flag.stop());
    assert!(flag.is_stopped());
}
#[test]
fn test_language() {
    assert_eq!((language("rs"), language("zz")), (Some("Rust"), None));
}
#[test]
fn test_config() {
    let cell = OnceLock::new();
    assert_eq!(config(&cell, || "one".into()), "one");
    assert_eq!(config(&cell, || "two".into()), "one");
}
