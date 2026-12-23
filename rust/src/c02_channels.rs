// API: mpsc::channel · Sender::clone / send · Receiver (recv, iter, try_recv, recv_timeout) · drop
use std::sync::mpsc::{self, Receiver, RecvTimeoutError};
use std::thread;
use std::time::Duration;

/// `n` threads each send their number (0..n). Returns all of them, sorted.
/// Trap: the receiving loop only ends when ALL the Senders are dropped.
pub fn gather(n: u32) -> Vec<u32> {
    todo!()
}

/// Starts a thread that sends the squares of `numbers`, and returns the Receiver right away.
pub fn squares(numbers: Vec<i32>) -> Receiver<i32> {
    todo!()
}

/// Takes everything that has already arrived, and never waits.
pub fn drain_ready(rx: &Receiver<i32>) -> Vec<i32> {
    todo!()
}

/// Waits at most `ms`: "got <n>", "too long" or "closed".
pub fn wait(rx: &Receiver<i32>, ms: u64) -> String {
    todo!()
}
