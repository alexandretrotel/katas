// API: sync::mpsc (channel, send().await, recv().await) · sync::oneshot (channel, send)
// The "actor" pattern: one task owns the state, the others send it messages.
use tokio::sync::{mpsc, oneshot};

/// Adds up everything that arrives, until the channel closes.
pub async fn sum(mut rx: mpsc::Receiver<u32>) -> u32 {
    todo!()
}

pub enum Message {
    Add(u32),
    Get(oneshot::Sender<u32>),
}

/// The actor: keeps a local total. Add makes it bigger, Get answers with it.
/// Stops when the channel is closed.
pub async fn counter(mut rx: mpsc::Receiver<Message>) {
    todo!()
}

/// Asks the actor for the total: create a oneshot, send Get, wait for the answer.
/// None if the actor has stopped.
pub async fn ask_total(actor: &mpsc::Sender<Message>) -> Option<u32> {
    todo!()
}
