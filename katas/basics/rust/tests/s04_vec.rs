use basics_rust::s04_vec::*;

#[test]
fn test_top() {
    assert_eq!(top(vec![3, 9, 1, 7], 2), [9, 7]);
}
#[test]
fn test_sort_by_length() {
    let mut words: Vec<String> = ["three", "hi", "six"].map(String::from).to_vec();
    sort_by_length(&mut words);
    assert_eq!(words, ["hi", "six", "three"]);
}
#[test]
fn test_remove_negatives() {
    let mut numbers = vec![1, -2, 0, -3];
    remove_negatives(&mut numbers);
    assert_eq!(numbers, [1, 0]);
}
#[test]
fn test_unique() {
    assert_eq!(unique(vec![3, 1, 3, 1]), [1, 3]);
}
#[test]
fn test_deltas() {
    assert_eq!(deltas(&[1, 4, 9]), [3, 5]);
}
#[test]
fn test_batches() {
    assert_eq!(batches(&[1, 2, 3], 2), [vec![1, 2], vec![3]]);
}
#[test]
fn test_contains_sorted() {
    assert!(contains_sorted(&[1, 3, 5], 3));
    assert!(!contains_sorted(&[1, 3, 5], 4));
}
#[test]
fn test_take_first() {
    let mut queue = vec![1, 2, 3];
    assert_eq!(take_first(&mut queue, 2), [1, 2]);
    assert_eq!(queue, [3]);
}
