// Article: Wire protocol
// A message: 1 byte for the type, 4 bytes for the length in big-endian (it counts
// itself, but not the type), then the content.
// API: to_be_bytes · from_be_bytes · extend_from_slice · split_first · slice.get(a..b) · try_into

/// "SELECT 1" → b"Q" + 00 00 00 0d + b"SELECT 1\0"
pub fn encode_query(sql: &str) -> Vec<u8> {
    todo!()
}

/// Reads the first message: (type, content, rest of the buffer).
/// None if the whole message has not arrived yet.
pub fn next_message(buffer: &[u8]) -> Option<(char, &[u8], &[u8])> {
    todo!()
}

/// The types of all the complete messages, joined. A simple query answers "TDCZ":
/// RowDescription, DataRow, CommandComplete, ReadyForQuery.
pub fn message_types(mut buffer: &[u8]) -> String {
    todo!()
}

/// The state inside ReadyForQuery: I "idle", T "transaction", E "failed", if not None.
pub fn transaction_state(content: &[u8]) -> Option<&'static str> {
    todo!()
}
