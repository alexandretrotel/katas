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
    match args {
        ["-l"] => Ok(Mode::Lines),
        ["-w"] => Ok(Mode::Words),
        [] | ["-h"] => Ok(Mode::Help),
        _ => Err(format!("unknown arguments: {}", args.join(" "))),
    }
}

/// Counts the lines or the words. Help → 0. Reads line by line.
pub fn count(mode: &Mode, input: impl BufRead) -> io::Result<usize> {
    let mut total = 0;
    for line in input.lines() {
        let line = line?;
        total += match mode {
            Mode::Lines => 1,
            Mode::Words => line.split_whitespace().count(),
            Mode::Help => 0,
        };
    }
    Ok(total)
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
    match parse_args(args) {
        Err(message) => {
            writeln!(errors, "{message}")?;
            Ok(2)
        }
        Ok(Mode::Help) => {
            writeln!(output, "usage: count [-l | -w]")?;
            Ok(0)
        }
        Ok(mode) => {
            writeln!(output, "{}", count(&mode, input)?)?;
            Ok(0)
        }
    }
}
