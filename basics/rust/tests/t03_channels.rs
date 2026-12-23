use basics_rust::t03_channels::*;
use tokio::sync::{mpsc, oneshot};

#[tokio::test]
async fn test_sum() {
    let (tx, rx) = mpsc::channel(1);
    tokio::spawn(async move {
        for n in 1..=4 {
            tx.send(n).await.unwrap();
        }
    });
    assert_eq!(sum(rx).await, 10);
}
#[tokio::test]
async fn test_counter() {
    let (tx, rx) = mpsc::channel(8);
    let actor = tokio::spawn(counter(rx));
    let (reply, answer) = oneshot::channel();
    for message in [Message::Add(2), Message::Add(3), Message::Get(reply)] {
        let _ = tx.send(message).await;
    }
    assert_eq!(answer.await, Ok(5));
    drop(tx);
    actor.await.unwrap();
}
#[tokio::test]
async fn test_ask_total() {
    let (tx, mut rx) = mpsc::channel(1);
    tokio::spawn(async move {
        if let Some(Message::Get(reply)) = rx.recv().await {
            let _ = reply.send(42);
        }
    });
    assert_eq!(ask_total(&tx).await, Some(42));
    assert_eq!(ask_total(&tx).await, None);
}
