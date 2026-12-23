use internals_postgres::p02_storage::*;

#[test]
fn test_parse_ctid() {
    assert_eq!(parse_ctid("(0,3)"), Some((0, 3)));
    assert_eq!(parse_ctid("0,3"), None);
    assert_eq!(parse_ctid("(a,3)"), None);
}
#[test]
fn test_locate() {
    assert_eq!(locate(2), (0, 16384));
    assert_eq!(locate(131_073), (1, 8192));
}
#[test]
fn test_file_name() {
    assert_eq!(file_name(16390, 0), "16390");
    assert_eq!(file_name(16390, 2), "16390.2");
}
#[test]
fn test_row_size() {
    assert_eq!(row_size(&[(8, 8), (1, 1), (8, 8)]), 24);
    assert_eq!(row_size(&[(8, 8), (8, 8), (1, 1)]), 17);
}
