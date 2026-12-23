// API: mpsc::channel · Sender::clone / send · Receiver (recv, iter, try_recv, recv_timeout) · drop
use std::sync::mpsc::{self, Receiver, RecvTimeoutError};
use std::thread;
use std::time::Duration;

/// `n` threads each send their number (0..n). Returns all of them, sorted.
/// Trap: the receiving loop only ends when ALL the Senders are dropped.
pub fn gather(n: u32) -> Vec<u32> {
    let (tx, rx) = mpsc::channel();
    for id in 0..n {
        let tx = tx.clone();
        thread::spawn(move || tx.send(id).unwrap());
    }
    drop(tx);
    let mut ids: Vec<u32> = rx.iter().collect();
    ids.sort();
    ids
}

/// Starts a thread that sends the squares of `numbers`, and returns the Receiver right away.
pub fn squares(numbers: Vec<i32>) -> Receiver<i32> {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for n in numbers {
            if tx.send(n * n).is_err() {
                break; // nobody is listening anymore
            }
        }
    });
    rx
}

/// Takes everything that has already arrived, and never waits.
pub fn drain_ready(rx: &Receiver<i32>) -> Vec<i32> {
    rx.try_iter().collect()
}

/// Waits at most `ms`: "got <n>", "too long" or "closed".
pub fn wait(rx: &Receiver<i32>, ms: u64) -> String {
    match rx.recv_timeout(Duration::from_millis(ms)) {
        Ok(n) => format!("got {n}"),
        Err(RecvTimeoutError::Timeout) => "too long".to_string(),
        Err(RecvTimeoutError::Disconnected) => "closed".to_string(),
    }
}
