use basics_rust::s13_matching::*;

fn set() -> Command {
    Command::Set {
        key: "a".into(),
        value: "1".into(),
    }
}
#[test]
fn test_parse() {
    assert_eq!(parse("GET a"), Some(Command::Get("a".into())));
    assert_eq!(parse("SET a 1"), Some(set()));
    assert_eq!(parse("QUIT"), Some(Command::Quit));
    assert_eq!(parse("GET"), None);
}
#[test]
fn test_is_write() {
    assert!(is_write(&set()));
    assert!(!is_write(&Command::Quit));
}
#[test]
fn test_key() {
    assert_eq!(key(&set()), Some("a"));
    assert_eq!(key(&Command::Get("b".into())), Some("b"));
    assert_eq!(key(&Command::Quit), None);
}
#[test]
fn test_status_kind() {
    assert_eq!(
        [204, 404, 500, 302].map(status_kind),
        ["ok", "client", "server", "other"]
    );
}
#[test]
fn test_domain() {
    assert_eq!((domain("ann@mail.com"), domain("ann")), ("mail.com", "?"));
}
