use basics_rust::s06_maps::*;
use std::collections::{BTreeMap, HashMap};

#[test]
fn test_count_words() {
    assert_eq!(
        count_words("a b a"),
        HashMap::from([("a".into(), 2), ("b".into(), 1)])
    );
}
#[test]
fn test_group_by_length() {
    let groups = group_by_length(&["hi", "hello", "yo"]);
    assert_eq!(
        groups,
        HashMap::from([
            (2, vec!["hi".into(), "yo".into()]),
            (5, vec!["hello".into()])
        ])
    );
}
#[test]
fn test_stock() {
    let stocks = HashMap::from([("screw".to_string(), 7)]);
    assert_eq!((stock(&stocks, "screw"), stock(&stocks, "nail")), (7, 0));
}
#[test]
fn test_common() {
    assert_eq!(common(&[3, 1, 2, 3], &[3, 4, 2]), [2, 3]);
}
#[test]
fn test_between() {
    let events = BTreeMap::from(
        [(8, "sunrise"), (12, "noon"), (22, "night")].map(|(h, n)| (h, n.to_string())),
    );
    assert_eq!(between(&events, 8, 12), ["sunrise", "noon"]);
}
