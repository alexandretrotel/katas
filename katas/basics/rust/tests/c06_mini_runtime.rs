use basics_rust::c06_mini_runtime::*;
use std::future::Future;
use std::pin::pin;
use std::sync::Arc;
use std::task::{Context, Poll, Wake, Waker};
use std::thread;
use std::time::Duration;

#[test]
fn test_ready_after() {
    let mut cx = Context::from_waker(Waker::noop());
    let mut future = pin!(ReadyAfter(1));
    assert_eq!(future.as_mut().poll(&mut cx), Poll::Pending);
    assert_eq!(future.as_mut().poll(&mut cx), Poll::Ready("ready"));
}
#[test]
fn test_thread_waker() {
    Arc::new(ThreadWaker(thread::current())).wake();
    let start = std::time::Instant::now();
    thread::park_timeout(Duration::from_secs(2));
    assert!(
        start.elapsed() < Duration::from_secs(1),
        "the thread did not wake up"
    );
}
#[test]
fn test_block_on() {
    assert_eq!(block_on(async { 40 + 2 }), 42);
    // A future that another thread wakes up.
    let mut started = false;
    let woken = std::future::poll_fn(move |cx| {
        if started {
            return Poll::Ready("awake");
        }
        started = true;
        let waker = cx.waker().clone();
        thread::spawn(move || {
            thread::sleep(Duration::from_millis(10));
            waker.wake();
        });
        Poll::Pending
    });
    assert_eq!(block_on(woken), "awake");
}
