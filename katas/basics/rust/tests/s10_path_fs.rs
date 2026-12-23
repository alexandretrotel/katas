use basics_rust::s10_path_fs::*;
use std::fs;
use std::path::{Path, PathBuf};

fn temp(name: &str) -> PathBuf {
    let dir = std::env::temp_dir().join(format!("kata-{}-{name}", std::process::id()));
    fs::create_dir_all(&dir).unwrap();
    dir
}
#[test]
fn test_extension() {
    assert_eq!(extension(Path::new("photo.min.jpg")), Some("jpg"));
    assert_eq!(extension(Path::new("Makefile")), None);
}
#[test]
fn test_stem() {
    assert_eq!(stem(Path::new("/a/photo.jpg")), Some("photo"));
}
#[test]
fn test_to_js() {
    assert_eq!(to_js(Path::new("/a/app.ts")), Path::new("/a/app.js"));
}
#[test]
fn test_write_nested() {
    let file = temp("nested").join("x/y.txt");
    write_nested(&file, "hello").unwrap();
    assert_eq!(fs::read_to_string(file).unwrap(), "hello");
}
#[test]
fn test_read_or_empty() {
    let dir = temp("read");
    fs::write(dir.join("a"), "ok").unwrap();
    assert_eq!(read_or_empty(&dir.join("a")).unwrap(), "ok");
    assert_eq!(read_or_empty(&dir.join("missing")).unwrap(), "");
    assert!(read_or_empty(&dir).is_err());
}
#[test]
fn test_size() {
    let file = temp("size").join("a");
    fs::write(&file, "é").unwrap();
    assert_eq!(size(&file).unwrap(), 2);
}
#[test]
fn test_list() {
    let dir = temp("list");
    fs::write(dir.join("b"), "").unwrap();
    fs::write(dir.join("a"), "").unwrap();
    assert_eq!(list(&dir).unwrap(), [dir.join("a"), dir.join("b")]);
}
