// API: env::var · Command (args, output, status) · Duration · Instant::now / elapsed
use std::process::Command;
use std::time::{Duration, Instant};
use std::{env, io};

/// An environment variable, or `default`.
pub fn env_or(name: &str, default: &str) -> String {
    env::var(name).unwrap_or(default.to_string())
}

/// Runs a program and returns its stdout without spaces around it.
pub fn run(program: &str, args: &[&str]) -> io::Result<String> {
    let output = Command::new(program).args(args).output()?;
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

/// The exit code of the program.
pub fn exit_code(program: &str, args: &[&str]) -> io::Result<Option<i32>> {
    Ok(Command::new(program).args(args).status()?.code())
}

/// (1, 30) → 1 min 30 s, as a Duration.
pub fn duration(minutes: u64, seconds: u64) -> Duration {
    Duration::from_secs(minutes * 60 + seconds)
}

/// The result of `work`, and the time it took.
pub fn timed(work: fn() -> i32) -> (i32, Duration) {
    let start = Instant::now();
    let result = work();
    (result, start.elapsed())
}
