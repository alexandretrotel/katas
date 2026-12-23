use advanced_postgres::p05_wal::*;
use std::collections::HashMap;

#[test]
fn test_parse_lsn() {
    assert_eq!(parse_lsn("0/0151D1A8"), Some(0x0151_D1A8));
    assert_eq!(parse_lsn("1/00000000"), Some(1 << 32));
    assert_eq!(parse_lsn("xyz"), None);
}
#[test]
fn test_format_lsn() {
    assert_eq!(format_lsn(0x0151_D1A8), "0/0151D1A8");
    assert_eq!(format_lsn((10 << 32) + 1), "A/00000001");
}
#[test]
fn test_segment_name() {
    assert_eq!(segment_name(1, 0x0151_D1A8), "000000010000000000000001");
    assert_eq!(
        segment_name(1, (2 << 32) + 0xFF00_0000),
        "0000000100000002000000FF"
    );
}
#[test]
fn test_replay() {
    let record = |lsn, key, value| Record { lsn, key, value };
    let wal = [
        record(1, "a", 1),
        record(2, "a", 2),
        record(3, "b", 3),
        record(4, "a", 4),
    ];
    let mut pages = HashMap::from([("a", 9)]);
    replay(&mut pages, &wal[..3], 3);
    assert_eq!(pages, HashMap::from([("a", 9), ("b", 3)]));
    replay(&mut pages, &wal, 2);
    assert_eq!(pages["a"], 4);
}
