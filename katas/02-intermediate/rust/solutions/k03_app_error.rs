// API: std::error::Error (source) · Display · From · map_err · ? · enumerate
// One error type for the whole app. The crate `thiserror` writes this code for you.
use std::error::Error;
use std::num::ParseIntError;
use std::path::Path;
use std::{fmt, fs, io};

#[derive(Debug)]
pub enum AppError {
    Io(io::Error),
    Parse { line: usize, source: ParseIntError },
    Empty,
}

/// Io → "cannot read the file"; Parse → "line 3 is not a number"; Empty → "the file is empty"
impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            AppError::Io(_) => write!(f, "cannot read the file"),
            AppError::Parse { line, .. } => write!(f, "line {line} is not a number"),
            AppError::Empty => write!(f, "the file is empty"),
        }
    }
}

/// `source` gives the original error, or None for Empty.
impl Error for AppError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            AppError::Io(error) => Some(error),
            AppError::Parse { source, .. } => Some(source),
            AppError::Empty => None,
        }
    }
}

/// Lets `?` turn an io::Error into an AppError.
impl From<io::Error> for AppError {
    fn from(error: io::Error) -> Self {
        AppError::Io(error)
    }
}

/// Adds up a file with one number per line. The first line is line 1.
/// No line at all → Empty.
pub fn sum_file(path: &Path) -> Result<i64, AppError> {
    let text = fs::read_to_string(path)?;
    if text.is_empty() {
        return Err(AppError::Empty);
    }
    let mut total = 0;
    for (index, line) in text.lines().enumerate() {
        total += line.parse::<i64>().map_err(|source| AppError::Parse {
            line: index + 1,
            source,
        })?;
    }
    Ok(total)
}

/// The error and all its sources, joined with ": ".
/// "line 2 is not a number: invalid digit found in string"
pub fn full_message(error: &dyn Error) -> String {
    let mut message = error.to_string();
    let mut current = error.source();
    while let Some(source) = current {
        message.push_str(&format!(": {source}"));
        current = source.source();
    }
    message
}
