use basics_rust::s02_option::*;

#[test]
fn test_port() {
    assert_eq!((port(Some(80)), port(None)), (80, 3000));
}
#[test]
fn test_parse_age() {
    assert_eq!(parse_age(Some("42")), Some(42));
    assert_eq!(parse_age(Some("abc")), None);
    assert_eq!(parse_age(None), None);
}
#[test]
fn test_adult() {
    assert_eq!(
        (adult(Some(18)), adult(Some(17)), adult(None)),
        (Some(18), None, None)
    );
}
#[test]
fn test_display_name() {
    assert_eq!(display_name(&Some("Ann".into())), "Ann");
    assert_eq!(display_name(&None), "anonymous");
}
#[test]
fn test_take_job() {
    let mut slot = Some("build".to_string());
    assert_eq!(take_job(&mut slot).as_deref(), Some("build"));
    assert_eq!(slot, None);
}
#[test]
fn test_require() {
    assert_eq!(require(Some(1), "id"), Ok(1));
    assert_eq!(require(None, "id"), Err("id is missing".into()));
}
