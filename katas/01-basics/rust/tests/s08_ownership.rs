use basics_rust::s08_ownership::*;
use std::borrow::Cow;

#[test]
fn test_exclaim() {
    let mut text = String::from("oh");
    exclaim(&mut text);
    assert_eq!(text, "oh!");
}
#[test]
fn test_longest() {
    assert_eq!(longest("one", "three"), "three");
    assert_eq!(longest("aa", "bb"), "aa");
}
#[test]
fn test_flush() {
    let mut buffer = vec!["a".to_string()];
    assert_eq!(flush(&mut buffer), ["a"]);
    assert!(buffer.is_empty());
}
#[test]
fn test_rename() {
    let mut name = "Ann".to_string();
    assert_eq!(rename(&mut name, "Anna".into()), "Ann");
    assert_eq!(name, "Anna");
}
#[test]
fn test_exchange() {
    let (mut a, mut b) = ("a".to_string(), "b".to_string());
    exchange(&mut a, &mut b);
    assert_eq!((a.as_str(), b.as_str()), ("b", "a"));
}
#[test]
fn test_slug() {
    assert_eq!(slug("my title"), "my-title");
    assert!(matches!(slug("title"), Cow::Borrowed("title")));
}
