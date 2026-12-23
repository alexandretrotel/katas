// API: tokio::fs · AsyncReadExt (read_to_string) · AsyncWriteExt (write_all, flush) · AsyncBufReadExt (lines, next_line) · io::copy
use std::io;
use std::path::Path;
use tokio::fs::{self, File};
use tokio::io::{AsyncBufReadExt, AsyncRead, AsyncReadExt, AsyncWriteExt, BufReader};

/// Reads two files at the same time and joins them.
pub async fn read_both(a: &Path, b: &Path) -> io::Result<String> {
    todo!()
}

/// Creates the file and writes "line\n" for each line. Remember to flush:
/// if a Tokio File is dropped too early, you can lose data.
pub async fn write_lines(file: &Path, lines: &[&str]) -> io::Result<()> {
    todo!()
}

/// All the lines of an async source (file, socket...).
pub async fn read_lines(input: impl AsyncRead + Unpin) -> io::Result<Vec<String>> {
    todo!()
}

/// Copies a file piece by piece with io::copy, returns the number of bytes.
pub async fn copy(from: &Path, to: &Path) -> io::Result<u64> {
    todo!()
}
