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
        todo!()
    }
}

/// `source` gives the original error, or None for Empty.
impl Error for AppError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        todo!()
    }
}

/// Lets `?` turn an io::Error into an AppError.
impl From<io::Error> for AppError {
    fn from(error: io::Error) -> Self {
        todo!()
    }
}

/// Adds up a file with one number per line. The first line is line 1.
/// No line at all → Empty.
pub fn sum_file(path: &Path) -> Result<i64, AppError> {
    todo!()
}

/// The error and all its sources, joined with ": ".
/// "line 2 is not a number: invalid digit found in string"
pub fn full_message(error: &dyn Error) -> String {
    todo!()
}
