use basics_rust::s03_result::*;
use std::collections::HashMap;

#[test]
fn test_parse_port() {
    assert_eq!(parse_port("80"), Ok(80));
    assert_eq!(parse_port("abc"), Err("invalid port: abc".into()));
}
#[test]
fn test_parse_all() {
    assert_eq!(parse_all(&["1", "2"]), Ok(vec![1, 2]));
    assert!(parse_all(&["1", "x"]).is_err());
}
#[test]
fn test_parse_valid() {
    assert_eq!(parse_valid(&["1", "x", "3"]), [1, 3]);
}
#[test]
fn test_from() {
    let error = "x".parse::<i32>().unwrap_err();
    assert_eq!(
        ConfigError::from(error.clone()),
        ConfigError::Invalid(error)
    );
}
#[test]
fn test_read_port() {
    let config = |v: &str| HashMap::from([("port".to_string(), v.to_string())]);
    assert_eq!(read_port(&config("80")), Ok(80));
    assert!(matches!(
        read_port(&config("x")),
        Err(ConfigError::Invalid(_))
    ));
    assert_eq!(
        read_port(&HashMap::new()),
        Err(ConfigError::Missing("port".into()))
    );
}
