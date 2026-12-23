use intermediate_rust::k06_mini_cli::*;

const TEXT: &[u8] = b"one two\nthree\n";

#[test]
fn test_parse_args() {
    assert_eq!(parse_args(&["-l"]), Ok(Mode::Lines));
    assert_eq!(parse_args(&["-w"]), Ok(Mode::Words));
    assert_eq!(
        (parse_args(&[]), parse_args(&["-h"])),
        (Ok(Mode::Help), Ok(Mode::Help))
    );
    assert_eq!(
        parse_args(&["-l", "-x"]),
        Err("unknown arguments: -l -x".into())
    );
}
#[test]
fn test_count() {
    assert_eq!(count(&Mode::Lines, TEXT).unwrap(), 2);
    assert_eq!(count(&Mode::Words, TEXT).unwrap(), 3);
}
#[test]
fn test_run() {
    let call = |args: &[&str]| {
        let (mut output, mut errors) = (Vec::new(), Vec::new());
        let code = run(args, TEXT, &mut output, &mut errors).unwrap();
        (
            code,
            String::from_utf8(output).unwrap(),
            String::from_utf8(errors).unwrap(),
        )
    };
    assert_eq!(call(&["-w"]), (0, "3\n".into(), "".into()));
    assert_eq!(call(&[]), (0, "usage: count [-l | -w]\n".into(), "".into()));
    assert_eq!(
        call(&["-x"]),
        (2, "".into(), "unknown arguments: -x\n".into())
    );
}
