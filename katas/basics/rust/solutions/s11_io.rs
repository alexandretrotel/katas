// API: BufRead (lines, read_line) · Read (read_to_string) · Write (writeln!, flush) · BufReader
// `impl Read / Write` works with a file, a socket, stdin or a Vec<u8>.
use std::io::{self, BufRead, BufReader, Read, Write};

/// All the content, as text.
pub fn read_all(mut input: impl Read) -> io::Result<String> {
    let mut text = String::new();
    input.read_to_string(&mut text)?;
    Ok(text)
}

/// The first line, without the line break.
pub fn first_line(mut input: impl BufRead) -> io::Result<String> {
    let mut line = String::new();
    input.read_line(&mut line)?;
    Ok(line.trim_end().to_string())
}

/// The number of lines that contain `word`. `input` has no buffer: you must wrap it.
pub fn count_matches(input: impl Read, word: &str) -> io::Result<usize> {
    let mut count = 0;
    for line in BufReader::new(input).lines() {
        if line?.contains(word) {
            count += 1;
        }
    }
    Ok(count)
}

/// Writes "- item\n" for each item, then flushes the buffer.
pub fn write_list(mut output: impl Write, items: &[&str]) -> io::Result<()> {
    for item in items {
        writeln!(output, "- {item}")?;
    }
    output.flush()
}
