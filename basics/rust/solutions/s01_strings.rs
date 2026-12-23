// API: to_uppercase · split_whitespace · chars · rev · collect · split_once · strip_prefix · len

/// "hello" → "HELLO"
pub fn shout(text: &str) -> String {
    text.to_uppercase()
}

/// "  one   two " → 2
pub fn word_count(text: &str) -> usize {
    text.split_whitespace().count()
}

/// "abc" → "cba"
pub fn reverse(text: &str) -> String {
    text.chars().rev().collect()
}

/// "port=80" → Some(("port", "80")); "port" → None
pub fn key_value(line: &str) -> Option<(&str, &str)> {
    line.split_once('=')
}

/// "v1.2" → "1.2"; "1.2" → "1.2"
pub fn version(tag: &str) -> &str {
    tag.strip_prefix('v').unwrap_or(tag)
}

/// (bytes, characters): "é" → (2, 1)
pub fn sizes(text: &str) -> (usize, usize) {
    (text.len(), text.chars().count())
}
