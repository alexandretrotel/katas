// API: map_err · ? · From (automatic conversion with ?) · ok_or · collect into a Result
use std::collections::HashMap;
use std::num::ParseIntError;

#[derive(Debug, PartialEq)]
pub enum ConfigError {
    Missing(String),
    Invalid(ParseIntError),
}

/// "80" → Ok(80); if not, Err("invalid port: <text>")
pub fn parse_port(text: &str) -> Result<u16, String> {
    text.parse().map_err(|_| format!("invalid port: {text}"))
}

/// All the numbers, or the first error.
pub fn parse_all(items: &[&str]) -> Result<Vec<i32>, ParseIntError> {
    items.iter().map(|item| item.parse()).collect()
}

/// Only the valid numbers; ignore the errors.
pub fn parse_valid(items: &[&str]) -> Vec<i32> {
    items.iter().filter_map(|item| item.parse().ok()).collect()
}

/// Lets `?` turn a ParseIntError into a ConfigError.
impl From<ParseIntError> for ConfigError {
    fn from(error: ParseIntError) -> Self {
        ConfigError::Invalid(error)
    }
}

/// Reads the key "port". No key → Missing("port"); bad value → Invalid. Use `?` twice.
pub fn read_port(config: &HashMap<String, String>) -> Result<u16, ConfigError> {
    let text = config
        .get("port")
        .ok_or(ConfigError::Missing("port".to_string()))?;
    Ok(text.parse()?)
}
