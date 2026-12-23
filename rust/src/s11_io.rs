// API: BufRead (lines, read_line) · Read (read_to_string) · Write (writeln!, flush) · BufReader
// `impl Read / Write` works with a file, a socket, stdin or a Vec<u8>.
use std::io::{self, BufRead, BufReader, Read, Write};

/// All the content, as text.
pub fn read_all(mut input: impl Read) -> io::Result<String> {
    todo!()
}

/// The first line, without the line break.
pub fn first_line(mut input: impl BufRead) -> io::Result<String> {
    todo!()
}

/// The number of lines that contain `word`. `input` has no buffer: you must wrap it.
pub fn count_matches(input: impl Read, word: &str) -> io::Result<usize> {
    todo!()
}

/// Writes "- item\n" for each item, then flushes the buffer.
pub fn write_list(mut output: impl Write, items: &[&str]) -> io::Result<()> {
    todo!()
}
