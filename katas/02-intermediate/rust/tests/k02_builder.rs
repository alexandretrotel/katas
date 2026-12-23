use intermediate_rust::k02_builder::*;

fn builder() -> RequestBuilder {
    RequestBuilder::default()
}
#[test]
fn test_defaults() {
    let request = builder().url("https://x.dev").build().unwrap();
    let expected = Request {
        url: "https://x.dev".into(),
        method: "GET".into(),
        headers: vec![],
        timeout_ms: 5000,
    };
    assert_eq!(request, expected);
}
#[test]
fn test_everything() {
    let request = builder()
        .url(String::from("https://x.dev"))
        .method("POST")
        .header("accept", "text/html")
        .header("x-id", "1")
        .timeout_ms(100)
        .build()
        .unwrap();
    assert_eq!((request.method.as_str(), request.timeout_ms), ("POST", 100));
    assert_eq!(
        request.headers,
        [
            ("accept".into(), "text/html".into()),
            ("x-id".into(), "1".into())
        ]
    );
}
#[test]
fn test_errors() {
    assert_eq!(builder().build(), Err("url is missing".into()));
    assert_eq!(
        builder().url("x").timeout_ms(0).build(),
        Err("timeout must be more than 0".into())
    );
}
