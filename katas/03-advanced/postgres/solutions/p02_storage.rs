// Article: Storage on disk
// API: strip_prefix / strip_suffix · split_once · parse · next_multiple_of · fold

pub const PAGE_SIZE: u64 = 8192;
/// A table file is cut into 1 GB segments.
pub const PAGES_PER_FILE: u64 = 1024 * 1024 * 1024 / PAGE_SIZE;

/// "(0,3)" → Some((0, 3)): page 0, row 3.
pub fn parse_ctid(text: &str) -> Option<(u32, u16)> {
    let inner = text.strip_prefix('(')?.strip_suffix(')')?;
    let (page, row) = inner.split_once(',')?;
    Some((page.parse().ok()?, row.parse().ok()?))
}

/// Where to read a page: (segment number, position in bytes in this segment).
pub fn locate(page: u64) -> (u64, u64) {
    (page / PAGES_PER_FILE, page % PAGES_PER_FILE * PAGE_SIZE)
}

/// The file name: (16390, 0) → "16390"; (16390, 2) → "16390.2"
pub fn file_name(relation: u32, segment: u64) -> String {
    match segment {
        0 => relation.to_string(),
        n => format!("{relation}.{n}"),
    }
}

/// Size of the data of a row. Each column is (size, alignment), and starts
/// at a multiple of its alignment: bigint = (8, 8), boolean = (1, 1).
/// bigint, boolean, bigint → 24, with 7 bytes lost in padding.
pub fn row_size(columns: &[(usize, usize)]) -> usize {
    columns.iter().fold(0, |offset, (size, align)| {
        offset.next_multiple_of(*align) + size
    })
}
