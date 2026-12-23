use basics_rust::c05_condvar::*;
use std::thread;

#[test]
fn test_wait_and_open() {
    let gate = Gate::default();
    thread::scope(|s| {
        s.spawn(|| gate.wait());
        s.spawn(|| gate.wait());
        s.spawn(|| gate.open());
    });
    gate.wait();
}
#[test]
fn test_wait_at_most() {
    let gate = Gate::default();
    assert!(!gate.wait_at_most(10));
    gate.open();
    assert!(gate.wait_at_most(10));
}
