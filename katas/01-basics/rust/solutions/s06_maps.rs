// API: HashMap (entry, or_insert, or_default, get, copied) · HashSet (intersection) · BTreeMap (range)
use std::collections::{BTreeMap, HashMap, HashSet};

/// "a b a" → { "a": 2, "b": 1 }
pub fn count_words(text: &str) -> HashMap<String, u32> {
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word.to_string()).or_insert(0) += 1;
    }
    counts
}

/// Groups by length: { 2: ["hi"], 5: ["hello"] }
pub fn group_by_length(words: &[&str]) -> HashMap<usize, Vec<String>> {
    let mut groups: HashMap<usize, Vec<String>> = HashMap::new();
    for word in words {
        groups.entry(word.len()).or_default().push(word.to_string());
    }
    groups
}

/// The stock of a product, 0 if we do not know it.
pub fn stock(stocks: &HashMap<String, u32>, product: &str) -> u32 {
    stocks.get(product).copied().unwrap_or(0)
}

/// The items that are in both lists, sorted, without duplicates.
pub fn common(a: &[i32], b: &[i32]) -> Vec<i32> {
    let a: HashSet<i32> = a.iter().copied().collect();
    let b: HashSet<i32> = b.iter().copied().collect();
    let mut result: Vec<i32> = a.intersection(&b).copied().collect();
    result.sort();
    result
}

/// The events with an hour between `from` and `to` (both included), in order.
pub fn between(events: &BTreeMap<u32, String>, from: u32, to: u32) -> Vec<&str> {
    events
        .range(from..=to)
        .map(|(_, name)| name.as_str())
        .collect()
}
