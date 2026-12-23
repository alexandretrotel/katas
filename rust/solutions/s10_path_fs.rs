// API: Path (extension, file_stem, with_extension, join, parent) · fs (read_to_string, write, create_dir_all, read_dir, metadata)
use std::path::{Path, PathBuf};
use std::{fs, io};

/// "photo.min.jpg" → Some("jpg"). Without the dot, not like Node!
pub fn extension(file: &Path) -> Option<&str> {
    file.extension()?.to_str()
}

/// "/a/photo.jpg" → Some("photo")
pub fn stem(file: &Path) -> Option<&str> {
    file.file_stem()?.to_str()
}

/// "/a/app.ts" → "/a/app.js"
pub fn to_js(file: &Path) -> PathBuf {
    file.with_extension("js")
}

/// Writes a file. Creates the missing parent folders first.
pub fn write_nested(file: &Path, content: &str) -> io::Result<()> {
    if let Some(parent) = file.parent() {
        fs::create_dir_all(parent)?;
    }
    fs::write(file, content)
}

/// Reads the file; "" if it does not exist; returns the other errors (error.kind()).
pub fn read_or_empty(file: &Path) -> io::Result<String> {
    match fs::read_to_string(file) {
        Err(error) if error.kind() == io::ErrorKind::NotFound => Ok(String::new()),
        result => result,
    }
}

/// Size in bytes.
pub fn size(file: &Path) -> io::Result<u64> {
    Ok(fs::metadata(file)?.len())
}

/// The paths inside a folder, sorted.
pub fn list(dir: &Path) -> io::Result<Vec<PathBuf>> {
    let mut paths = Vec::new();
    for entry in fs::read_dir(dir)? {
        paths.push(entry?.path());
    }
    paths.sort();
    Ok(paths)
}
