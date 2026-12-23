// API: Path (extension, file_stem, with_extension, join, parent) · fs (read_to_string, write, create_dir_all, read_dir, metadata)
use std::path::{Path, PathBuf};
use std::{fs, io};

/// "photo.min.jpg" → Some("jpg"). Without the dot, not like Node!
pub fn extension(file: &Path) -> Option<&str> {
    todo!()
}

/// "/a/photo.jpg" → Some("photo")
pub fn stem(file: &Path) -> Option<&str> {
    todo!()
}

/// "/a/app.ts" → "/a/app.js"
pub fn to_js(file: &Path) -> PathBuf {
    todo!()
}

/// Writes a file. Creates the missing parent folders first.
pub fn write_nested(file: &Path, content: &str) -> io::Result<()> {
    todo!()
}

/// Reads the file; "" if it does not exist; returns the other errors (error.kind()).
pub fn read_or_empty(file: &Path) -> io::Result<String> {
    todo!()
}

/// Size in bytes.
pub fn size(file: &Path) -> io::Result<u64> {
    todo!()
}

/// The paths inside a folder, sorted.
pub fn list(dir: &Path) -> io::Result<Vec<PathBuf>> {
    todo!()
}
