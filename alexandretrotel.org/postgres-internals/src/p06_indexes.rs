// Article: Indexes
// A B-tree index = sorted entries (key → ctid). Here, everything fits in one slice.
// API: binary_search_by · partition_point · cmp · take_while

pub type Ctid = (u32, u16);

/// WHERE email = key, in O(log n). The emails are unique.
pub fn lookup(index: &[(&str, Ctid)], key: &str) -> Option<Ctid> {
    todo!()
}

/// WHERE email >= key: find the start with partition_point, then read to the right.
pub fn scan_from(index: &[(&str, Ctid)], key: &str) -> Vec<Ctid> {
    todo!()
}

/// Index on (country, city). WHERE country = c: the entries are next to each other,
/// so partition_point for the start, then take_while.
pub fn cities_of<'a>(index: &[(&'a str, &'a str)], country: &str) -> Vec<&'a str> {
    todo!()
}

/// WHERE city = x alone: the cities are in many places, you must read EVERYTHING.
/// Returns (number of entries read, countries found).
pub fn countries_with<'a>(index: &[(&'a str, &'a str)], city: &str) -> (usize, Vec<&'a str>) {
    todo!()
}
