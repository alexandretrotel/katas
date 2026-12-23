use basics_rust::s12_process_time::*;
use std::time::Duration;

#[test]
fn test_env_or() {
    assert_eq!(env_or("KATA_MISSING", "x"), "x");
    assert_ne!(env_or("PATH", "x"), "x");
}
#[test]
fn test_run() {
    assert_eq!(run("echo", &["hello"]).unwrap(), "hello");
    assert!(run("program-that-does-not-exist", &[]).is_err());
}
#[test]
fn test_exit_code() {
    assert_eq!(exit_code("sh", &["-c", "exit 3"]).unwrap(), Some(3));
}
#[test]
fn test_duration() {
    assert_eq!(duration(1, 30), Duration::from_millis(90_000));
}
#[test]
fn test_timed() {
    let (result, elapsed) = timed(|| {
        std::thread::sleep(Duration::from_millis(10));
        7
    });
    assert_eq!(result, 7);
    assert!(elapsed >= Duration::from_millis(10));
}
