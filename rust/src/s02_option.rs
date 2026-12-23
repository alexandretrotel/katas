// API: unwrap_or · and_then · filter · take · as_deref · ok_or_else · parse().ok()

/// The port, or 3000 by default.
pub fn port(value: Option<u16>) -> u16 {
    todo!()
}

/// Some("42") → Some(42); Some("abc") → None; None → None
pub fn parse_age(text: Option<&str>) -> Option<u8> {
    todo!()
}

/// Keeps the age only if it is 18 or more.
pub fn adult(age: Option<u8>) -> Option<u8> {
    todo!()
}

/// The name, or "anonymous". Without a clone.
pub fn display_name(name: &Option<String>) -> &str {
    todo!()
}

/// Takes the value out and leaves None in its place.
pub fn take_job(slot: &mut Option<String>) -> Option<String> {
    todo!()
}

/// None → Err("id is missing"), with the name of the field you received.
pub fn require(value: Option<u32>, field: &str) -> Result<u32, String> {
    todo!()
}
