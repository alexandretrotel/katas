use basics_rust::s05_iterators::*;

#[test]
fn test_sum_even_squares() {
    assert_eq!(sum_even_squares(&[1, 2, 3, 4]), 20);
}
#[test]
fn test_numbered() {
    assert_eq!(numbered(&["a", "b"]), ["1. a", "2. b"]);
}
#[test]
fn test_dot() {
    assert_eq!(dot(&[1, 2], &[3, 4]), 11);
}
#[test]
fn test_split_parity() {
    assert_eq!(split_parity(vec![1, 2, 3, 4]), (vec![2, 4], vec![1, 3]));
}
#[test]
fn test_first_negative() {
    assert_eq!(first_negative(&[1, -2, -3]), Some(1));
    assert_eq!(first_negative(&[1]), None);
}
#[test]
fn test_all_words() {
    assert_eq!(all_words(&["one two", "three"]), ["one", "two", "three"]);
}
#[test]
fn test_until_zero() {
    assert_eq!(until_zero(&[1, 2, 0, 3]), [1, 2]);
}
#[test]
fn test_longest() {
    assert_eq!(longest(&["one", "three", "six"]), Some("three"));
    assert_eq!(longest(&[]), None);
}
