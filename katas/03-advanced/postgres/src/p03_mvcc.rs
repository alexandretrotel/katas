// Article: MVCC and transactions
// To keep it simple, we say that every finished transaction is committed (no aborts).
// API: split(':') · filter · map · collect · contains

/// pg_current_snapshot(): "820:824:820,822" → xmin 820, xmax 824, running [820, 822]
#[derive(Debug, PartialEq)]
pub struct Snapshot {
    pub xmin: u32,
    pub xmax: u32,
    pub running: Vec<u32>,
}

/// A version of a row. xmax is 0 if nobody deleted or changed it.
#[derive(Debug, PartialEq, Clone)]
pub struct Version {
    pub xmin: u32,
    pub xmax: u32,
    pub name: &'static str,
}

/// Parses the text of a snapshot. The list can be empty: "820:820:".
pub fn parse_snapshot(text: &str) -> Option<Snapshot> {
    todo!()
}

/// Was the transaction finished when we took the snapshot?
/// Before xmin: yes. From xmax: no. Between the two: yes if it is not in running.
pub fn is_finished(snapshot: &Snapshot, xid: u32) -> bool {
    todo!()
}

/// Visible if xmin is finished, and xmax is 0 or not finished.
pub fn is_visible(snapshot: &Snapshot, version: &Version) -> bool {
    todo!()
}

/// An UPDATE by the transaction `xid`: marks the last version as replaced,
/// and adds the new one. Nothing is overwritten.
pub fn update(versions: &mut Vec<Version>, xid: u32, name: &'static str) {
    todo!()
}
