use basics_rust::t08_tcp::*;
use std::time::Duration;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};
use tokio::time::timeout;

async fn ping(client: &mut TcpStream) -> String {
    client.write_all(b"ping").await.unwrap();
    let mut buffer = [0; 4];
    let read = timeout(Duration::from_secs(1), client.read_exact(&mut buffer)).await;
    read.expect("no answer").expect("connection closed");
    String::from_utf8(buffer.to_vec()).unwrap()
}
#[tokio::test]
async fn test_echo() {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let mut client = TcpStream::connect(listener.local_addr().unwrap())
        .await
        .unwrap();
    let (socket, _) = listener.accept().await.unwrap();
    tokio::spawn(echo(socket));
    assert_eq!(ping(&mut client).await, "ping");
}
#[tokio::test]
async fn test_serve() {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    tokio::spawn(serve(listener));
    // The first client stays connected: the second one must still get an answer.
    let mut first = TcpStream::connect(address).await.unwrap();
    let mut second = TcpStream::connect(address).await.unwrap();
    assert_eq!(ping(&mut second).await, "ping");
    assert_eq!(ping(&mut first).await, "ping");
}
#[tokio::test]
async fn test_request() {
    let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    tokio::spawn(async move {
        let (mut socket, _) = listener.accept().await.unwrap();
        let mut text = String::new();
        socket.read_to_string(&mut text).await.unwrap();
        socket
            .write_all(format!("got {text}").as_bytes())
            .await
            .unwrap();
    });
    assert_eq!(request(address, "hello").await.unwrap(), "got hello");
}
