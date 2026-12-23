use basics_rust::t07_io::*;
use std::fs;
use std::path::PathBuf;

fn temp(name: &str) -> PathBuf {
    let dir = std::env::temp_dir().join(format!("kata-tokio-{}-{name}", std::process::id()));
    fs::create_dir_all(&dir).unwrap();
    dir
}
#[tokio::test]
async fn test_read_both() {
    let dir = temp("both");
    fs::write(dir.join("a"), "one").unwrap();
    fs::write(dir.join("b"), "two").unwrap();
    assert_eq!(
        read_both(&dir.join("a"), &dir.join("b")).await.unwrap(),
        "onetwo"
    );
    assert!(
        read_both(&dir.join("a"), &dir.join("missing"))
            .await
            .is_err()
    );
}
#[tokio::test]
async fn test_write_lines() {
    let file = temp("write").join("a");
    write_lines(&file, &["one", "two"]).await.unwrap();
    assert_eq!(fs::read_to_string(file).unwrap(), "one\ntwo\n");
}
#[tokio::test]
async fn test_read_lines() {
    assert_eq!(
        read_lines("one\ntwo".as_bytes()).await.unwrap(),
        ["one", "two"]
    );
}
#[tokio::test]
async fn test_copy() {
    let dir = temp("copy");
    fs::write(dir.join("a"), "hello").unwrap();
    assert_eq!(copy(&dir.join("a"), &dir.join("b")).await.unwrap(), 5);
    assert_eq!(fs::read_to_string(dir.join("b")).unwrap(), "hello");
}
