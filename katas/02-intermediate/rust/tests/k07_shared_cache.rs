use intermediate_rust::k07_shared_cache::*;
use std::sync::mpsc;
use std::thread;
use std::time::Duration;

#[test]
fn test_computed() {
    assert_eq!(Cache::default().computed(), 0);
}
#[test]
fn test_get_or_compute() {
    let cache = Cache::default();
    assert_eq!(cache.get_or_compute("a", || 1), 1);
    assert_eq!(cache.clone().get_or_compute("a", || 2), 1);
    assert_eq!(cache.get_or_compute("b", || 3), 3);
    assert_eq!(cache.computed(), 2);
}
#[test]
fn test_same_key() {
    let cache = Cache::default();
    let slow = || {
        thread::sleep(Duration::from_millis(20));
        7
    };
    let handles: Vec<_> = (0..4)
        .map(|_| {
            let cache = cache.clone();
            thread::spawn(move || cache.get_or_compute("a", slow))
        })
        .collect();
    assert!(handles.into_iter().all(|h| h.join().unwrap() == 7));
    assert_eq!(cache.computed(), 1);
}
#[test]
fn test_other_key() {
    let cache = Cache::default();
    let (started, wait_start) = mpsc::channel();
    let (finish, wait_finish) = mpsc::channel::<()>();
    let slow = cache.clone();
    thread::spawn(move || {
        slow.get_or_compute("slow", || {
            started.send(()).unwrap();
            let _ = wait_finish.recv();
            1
        })
    });
    wait_start.recv().unwrap();
    let (done, wait_done) = mpsc::channel();
    thread::spawn(move || done.send(cache.get_or_compute("fast", || 2)));
    let fast = wait_done.recv_timeout(Duration::from_secs(1));
    let _ = finish.send(());
    assert_eq!(fast, Ok(2), "the slow key blocks the other keys");
}
