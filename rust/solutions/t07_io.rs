// API: tokio::fs · AsyncReadExt (read_to_string) · AsyncWriteExt (write_all, flush) · AsyncBufReadExt (lines, next_line) · io::copy
use std::io;
use std::path::Path;
use tokio::fs::{self, File};
use tokio::io::{AsyncBufReadExt, AsyncRead, AsyncReadExt, AsyncWriteExt, BufReader};

/// Reads two files at the same time and joins them.
pub async fn read_both(a: &Path, b: &Path) -> io::Result<String> {
    let (a, b) = tokio::try_join!(fs::read_to_string(a), fs::read_to_string(b))?;
    Ok(a + &b)
}

/// Creates the file and writes "line\n" for each line. Remember to flush:
/// if a Tokio File is dropped too early, you can lose data.
pub async fn write_lines(file: &Path, lines: &[&str]) -> io::Result<()> {
    let mut output = File::create(file).await?;
    for line in lines {
        output.write_all(format!("{line}\n").as_bytes()).await?;
    }
    output.flush().await
}

/// All the lines of an async source (file, socket...).
pub async fn read_lines(input: impl AsyncRead + Unpin) -> io::Result<Vec<String>> {
    let mut lines = BufReader::new(input).lines();
    let mut result = Vec::new();
    while let Some(line) = lines.next_line().await? {
        result.push(line);
    }
    Ok(result)
}

/// Copies a file piece by piece with io::copy, returns the number of bytes.
pub async fn copy(from: &Path, to: &Path) -> io::Result<u64> {
    let mut input = File::open(from).await?;
    let mut output = File::create(to).await?;
    let bytes = tokio::io::copy(&mut input, &mut output).await?;
    output.flush().await?;
    Ok(bytes)
}
