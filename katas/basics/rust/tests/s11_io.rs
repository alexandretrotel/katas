use basics_rust::s11_io::*;

#[test]
fn test_read_all() {
    assert_eq!(read_all("héllo".as_bytes()).unwrap(), "héllo");
}
#[test]
fn test_first_line() {
    assert_eq!(first_line("one\ntwo\n".as_bytes()).unwrap(), "one");
}
#[test]
fn test_count_matches() {
    assert_eq!(
        count_matches("err 1\nok\nerr 2".as_bytes(), "err").unwrap(),
        2
    );
}
#[test]
fn test_write_list() {
    let mut output = Vec::new();
    write_list(&mut output, &["a", "b"]).unwrap();
    assert_eq!(output, b"- a\n- b\n");
}
