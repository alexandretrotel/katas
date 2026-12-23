use advanced_postgres::p06_indexes::*;

const EMAILS: [(&str, Ctid); 4] = [
    ("ann", (0, 3)),
    ("bob", (0, 1)),
    ("eve", (1, 2)),
    ("tom", (0, 2)),
];
const PLACES: [(&str, &str); 4] = [
    ("FR", "Lyon"),
    ("FR", "Paris"),
    ("UK", "London"),
    ("US", "Paris"),
];

#[test]
fn test_lookup() {
    assert_eq!(lookup(&EMAILS, "eve"), Some((1, 2)));
    assert_eq!(lookup(&EMAILS, "zoe"), None);
}
#[test]
fn test_scan_from() {
    assert_eq!(scan_from(&EMAILS, "c"), [(1, 2), (0, 2)]);
    assert_eq!(scan_from(&EMAILS, "eve"), [(1, 2), (0, 2)]);
}
#[test]
fn test_cities_of() {
    assert_eq!(cities_of(&PLACES, "FR"), ["Lyon", "Paris"]);
    assert!(cities_of(&PLACES, "ES").is_empty());
}
#[test]
fn test_countries_with() {
    assert_eq!(countries_with(&PLACES, "Paris"), (4, vec!["FR", "US"]));
}
