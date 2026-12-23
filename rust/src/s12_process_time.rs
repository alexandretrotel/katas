// API: env::var · Command (args, output, status) · Duration · Instant::now / elapsed
use std::process::Command;
use std::time::{Duration, Instant};
use std::{env, io};

/// An environment variable, or `default`.
pub fn env_or(name: &str, default: &str) -> String {
    todo!()
}

/// Runs a program and returns its stdout without spaces around it.
pub fn run(program: &str, args: &[&str]) -> io::Result<String> {
    todo!()
}

/// The exit code of the program.
pub fn exit_code(program: &str, args: &[&str]) -> io::Result<Option<i32>> {
    todo!()
}

/// (1, 30) → 1 min 30 s, as a Duration.
pub fn duration(minutes: u64, seconds: u64) -> Duration {
    todo!()
}

/// The result of `work`, and the time it took.
pub fn timed(work: fn() -> i32) -> (i32, Duration) {
    todo!()
}
