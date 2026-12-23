// Article: Indexes
// A B-tree index = sorted entries (key → ctid). Here, everything fits in one slice.
// API: binary_search_by · partition_point · cmp · take_while

pub type Ctid = (u32, u16);

/// WHERE email = key, in O(log n). The emails are unique.
pub fn lookup(index: &[(&str, Ctid)], key: &str) -> Option<Ctid> {
    let position = index.binary_search_by(|(email, _)| email.cmp(&key)).ok()?;
    Some(index[position].1)
}

/// WHERE email >= key: find the start with partition_point, then read to the right.
pub fn scan_from(index: &[(&str, Ctid)], key: &str) -> Vec<Ctid> {
    let start = index.partition_point(|(email, _)| *email < key);
    index[start..].iter().map(|(_, ctid)| *ctid).collect()
}

/// Index on (country, city). WHERE country = c: the entries are next to each other,
/// so partition_point for the start, then take_while.
pub fn cities_of<'a>(index: &[(&'a str, &'a str)], country: &str) -> Vec<&'a str> {
    let start = index.partition_point(|(c, _)| *c < country);
    index[start..]
        .iter()
        .take_while(|(c, _)| *c == country)
        .map(|(_, city)| *city)
        .collect()
}

/// WHERE city = x alone: the cities are in many places, you must read EVERYTHING.
/// Returns (number of entries read, countries found).
pub fn countries_with<'a>(index: &[(&'a str, &'a str)], city: &str) -> (usize, Vec<&'a str>) {
    let countries = index
        .iter()
        .filter(|(_, c)| *c == city)
        .map(|(country, _)| *country)
        .collect();
    (index.len(), countries)
}
