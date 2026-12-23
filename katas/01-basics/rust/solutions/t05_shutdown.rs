// API: select! in a loop · sync::watch (changed, borrow) · sync::broadcast (subscribe) · sync::Notify
use tokio::sync::{Notify, broadcast, mpsc, watch};

/// Handles the jobs until it must stop: loop with select! between jobs.recv() and stop.changed().
/// Also stops if the jobs channel closes. Returns the jobs it handled.
pub async fn worker(mut jobs: mpsc::Receiver<u32>, mut stop: watch::Receiver<bool>) -> Vec<u32> {
    let mut done = Vec::new();
    loop {
        tokio::select! {
            job = jobs.recv() => match job {
                Some(job) => done.push(job),
                None => return done,
            },
            _ = stop.changed() => return done,
        }
    }
}

/// broadcast: each subscriber gets each message. Creates 2 subscribers, sends `text`,
/// and returns what each one received.
pub async fn announce(text: &str) -> (String, String) {
    let (tx, mut first) = broadcast::channel(8);
    let mut second = tx.subscribe();
    tx.send(text.to_string()).unwrap();
    (first.recv().await.unwrap(), second.recv().await.unwrap())
}

/// Waits for the signal, then returns "go". (Notify does not carry any data.)
pub async fn wait_signal(signal: &Notify) -> &'static str {
    signal.notified().await;
    "go"
}
