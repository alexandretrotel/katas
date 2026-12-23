use basics_rust::s01_strings::*;

#[test]
fn test_shout() {
    assert_eq!(shout("hello é"), "HELLO É");
}
#[test]
fn test_word_count() {
    assert_eq!(word_count("  one   two "), 2);
}
#[test]
fn test_reverse() {
    assert_eq!(reverse("abé"), "éba");
}
#[test]
fn test_key_value() {
    assert_eq!(key_value("a=b=c"), Some(("a", "b=c")));
    assert_eq!(key_value("port"), None);
}
#[test]
fn test_version() {
    assert_eq!(version("v1.2"), "1.2");
    assert_eq!(version("1.2"), "1.2");
}
#[test]
fn test_sizes() {
    assert_eq!(sizes("é"), (2, 1));
}
