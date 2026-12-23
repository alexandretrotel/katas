// API: net::TcpListener (accept) · net::TcpStream (connect, split) · io::copy · shutdown
use std::io;
use std::net::SocketAddr;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};

/// Sends back to the client everything it sends: split() the socket, then io::copy.
pub async fn echo(mut socket: TcpStream) -> io::Result<()> {
    todo!()
}

/// Accepts connections forever. `echo` handles each one in its own task.
pub async fn serve(listener: TcpListener) -> io::Result<()> {
    todo!()
}

/// Connects, sends `message`, closes the write side (shutdown), reads the whole answer.
pub async fn request(address: SocketAddr, message: &str) -> io::Result<String> {
    todo!()
}
