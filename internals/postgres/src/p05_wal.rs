// Article: WAL
// API: split_once · u64::from_str_radix · shifts << >> · {:X} and {:08X} · filter · HashMap::insert
use std::collections::HashMap;

/// An LSN is a 64-bit position, written as two hexadecimal halves.
/// "0/0151D1A8" → Some(0x0151D1A8); "1/00000000" → Some(1 << 32)
pub fn parse_lsn(text: &str) -> Option<u64> {
    todo!()
}

/// The opposite: 0x0151D1A8 → "0/0151D1A8"
pub fn format_lsn(lsn: u64) -> String {
    todo!()
}

/// The pg_wal file that contains this LSN. A segment is 16 MB (1 << 24 bytes).
/// Name = timeline, high half of the LSN, segment number in that half: 3 × 8 hex digits.
pub fn segment_name(timeline: u32, lsn: u64) -> String {
    todo!()
}

pub struct Record {
    pub lsn: u64,
    pub key: &'static str,
    pub value: i32,
}

/// Recovery after a crash: replays on `pages`, in order,
/// each record from the checkpoint (included).
pub fn replay(pages: &mut HashMap<&'static str, i32>, wal: &[Record], checkpoint: u64) {
    todo!()
}
