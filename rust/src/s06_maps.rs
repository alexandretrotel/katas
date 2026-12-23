// API: HashMap (entry, or_insert, or_default, get, copied) · HashSet (intersection) · BTreeMap (range)
use std::collections::{BTreeMap, HashMap, HashSet};

/// "a b a" → { "a": 2, "b": 1 }
pub fn count_words(text: &str) -> HashMap<String, u32> {
    todo!()
}

/// Groups by length: { 2: ["hi"], 5: ["hello"] }
pub fn group_by_length(words: &[&str]) -> HashMap<usize, Vec<String>> {
    todo!()
}

/// The stock of a product, 0 if we do not know it.
pub fn stock(stocks: &HashMap<String, u32>, product: &str) -> u32 {
    todo!()
}

/// The items that are in both lists, sorted, without duplicates.
pub fn common(a: &[i32], b: &[i32]) -> Vec<i32> {
    todo!()
}

/// The events with an hour between `from` and `to` (both included), in order.
pub fn between(events: &BTreeMap<u32, String>, from: u32, to: u32) -> Vec<&str> {
    todo!()
}
