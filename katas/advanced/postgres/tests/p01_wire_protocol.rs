use advanced_postgres::p01_wire_protocol::*;

#[test]
fn test_encode_query() {
    assert_eq!(encode_query("SELECT 1"), b"Q\x00\x00\x00\x0dSELECT 1\0");
}
#[test]
fn test_next_message() {
    let buffer = b"Z\x00\x00\x00\x05Inext";
    assert_eq!(next_message(buffer), Some(('Z', &b"I"[..], &b"next"[..])));
    assert_eq!(next_message(b"Z\x00\x00\x00\x05"), None);
    assert_eq!(next_message(b"Z\x00"), None);
}
#[test]
fn test_message_types() {
    assert_eq!(
        message_types(b"T\0\0\0\x04D\0\0\0\x05xC\0\0\0\x04Z\0\0\0\x05I"),
        "TDCZ"
    );
}
#[test]
fn test_transaction_state() {
    assert_eq!(transaction_state(b"I"), Some("idle"));
    assert_eq!(transaction_state(b"E"), Some("failed"));
    assert_eq!(transaction_state(b"?"), None);
}
