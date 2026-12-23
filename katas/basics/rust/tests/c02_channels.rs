use basics_rust::c02_channels::*;
use std::sync::mpsc;

#[test]
fn test_gather() {
    assert_eq!(gather(4), [0, 1, 2, 3]);
}
#[test]
fn test_squares() {
    assert_eq!(squares(vec![1, 2, 3]).iter().collect::<Vec<_>>(), [1, 4, 9]);
}
#[test]
fn test_drain_ready() {
    let (tx, rx) = mpsc::channel();
    tx.send(1).unwrap();
    tx.send(2).unwrap();
    assert_eq!(drain_ready(&rx), [1, 2]);
    assert_eq!(drain_ready(&rx), []);
}
#[test]
fn test_wait() {
    let (tx, rx) = mpsc::channel();
    tx.send(5).unwrap();
    assert_eq!(wait(&rx, 10), "got 5");
    assert_eq!(wait(&rx, 10), "too long");
    drop(tx);
    assert_eq!(wait(&rx, 10), "closed");
}
