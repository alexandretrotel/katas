use intermediate_rust::k03_app_error::*;
use std::error::Error;
use std::path::PathBuf;
use std::{fs, io};

fn file(name: &str, content: &str) -> PathBuf {
    let path = std::env::temp_dir().join(format!("kata-error-{}-{name}", std::process::id()));
    fs::write(&path, content).unwrap();
    path
}
fn parse_error() -> AppError {
    AppError::Parse {
        line: 2,
        source: "x".parse::<i32>().unwrap_err(),
    }
}
#[test]
fn test_display() {
    assert_eq!(parse_error().to_string(), "line 2 is not a number");
    assert_eq!(AppError::Empty.to_string(), "the file is empty");
}
#[test]
fn test_source() {
    assert!(parse_error().source().is_some());
    assert!(AppError::Empty.source().is_none());
}
#[test]
fn test_from() {
    let error = AppError::from(io::Error::other("disk"));
    assert!(matches!(error, AppError::Io(_)));
}
#[test]
fn test_sum_file() {
    assert_eq!(sum_file(&file("ok", "1\n2\n-5\n")).unwrap(), -2);
    assert!(matches!(
        sum_file(&file("bad", "1\nx\n")),
        Err(AppError::Parse { line: 2, .. })
    ));
    assert!(matches!(sum_file(&file("empty", "")), Err(AppError::Empty)));
    assert!(matches!(
        sum_file(&PathBuf::from("/no/such/file")),
        Err(AppError::Io(_))
    ));
}
#[test]
fn test_full_message() {
    #[derive(Debug)]
    struct Layer(&'static str, Option<Box<Layer>>);
    impl std::fmt::Display for Layer {
        fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
            write!(f, "{}", self.0)
        }
    }
    impl Error for Layer {
        fn source(&self) -> Option<&(dyn Error + 'static)> {
            self.1.as_ref().map(|e| e.as_ref() as _)
        }
    }
    let error = Layer(
        "app",
        Some(Box::new(Layer(
            "network",
            Some(Box::new(Layer("timeout", None))),
        ))),
    );
    assert_eq!(full_message(&error), "app: network: timeout");
}
