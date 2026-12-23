use Lock::*;
use advanced_postgres::p07_locks::*;
use std::collections::HashMap;

#[test]
fn test_conflicts() {
    assert!(!conflicts(AccessShare, RowExclusive));
    assert!(conflicts(AccessShare, AccessExclusive));
    assert!(conflicts(AccessExclusive, RowExclusive));
}
#[test]
fn test_must_wait() {
    assert!(!must_wait(&[AccessShare], &[], AccessShare));
    assert!(must_wait(&[AccessShare], &[], AccessExclusive));
    assert!(must_wait(&[AccessShare], &[AccessExclusive], AccessShare));
}
#[test]
fn test_find_deadlock() {
    assert_eq!(
        find_deadlock(&HashMap::from([(4821, 4822), (4822, 4821)]), 4821),
        Some(vec![4821, 4822])
    );
    assert_eq!(find_deadlock(&HashMap::from([(1, 2), (2, 3)]), 1), None);
    assert_eq!(
        find_deadlock(&HashMap::from([(1, 2), (2, 3), (3, 2)]), 1),
        None
    );
}
#[test]
fn test_safe_order() {
    assert_eq!(safe_order(vec![2, 1]), [1, 2]);
}
