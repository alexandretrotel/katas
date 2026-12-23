// API: slice patterns · impl BufRead / impl Write · writeln! · lines
// A small `wc`. `run` gets its input and output as parameters, so we can test it without a terminal.
use std::io::{self, BufRead, Write};

#[derive(Debug, PartialEq)]
pub enum Mode {
    Lines,
    Words,
    Help,
}

/// ["-l"] → Lines; ["-w"] → Words; ["-h"] or nothing → Help
/// anything else → Err("unknown arguments: a b") with the arguments joined with a space
pub fn parse_args(args: &[&str]) -> Result<Mode, String> {
    todo!()
}

/// Counts the lines or the words. Help → 0. Reads line by line.
pub fn count(mode: &Mode, input: impl BufRead) -> io::Result<usize> {
    todo!()
}

/// The whole program. Returns the exit code:
///   bad arguments → writes the message in `errors`, code 2
///   Help → writes "usage: count [-l | -w]" in `output`, code 0
///   Lines or Words → writes the number in `output`, code 0
pub fn run(
    args: &[&str],
    input: impl BufRead,
    mut output: impl Write,
    mut errors: impl Write,
) -> io::Result<i32> {
    todo!()
}
