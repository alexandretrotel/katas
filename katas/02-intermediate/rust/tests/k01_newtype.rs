use intermediate_rust::k01_newtype::*;

fn email() -> Email {
    Email::try_from(" Ann@Mail.com ").unwrap()
}
#[test]
fn test_try_from() {
    assert!(Email::try_from("ann@mail.com").is_ok());
    assert_eq!(Email::try_from("  "), Err(EmailError::Empty));
    for bad in ["ann", "@mail.com", "ann@"] {
        assert_eq!(Email::try_from(bad), Err(EmailError::MissingAt));
    }
}
#[test]
fn test_as_str() {
    assert_eq!(email().as_str(), "ann@mail.com");
}
#[test]
fn test_domain() {
    assert_eq!(email().domain(), "mail.com");
}
#[test]
fn test_display() {
    assert_eq!(email().to_string(), "***@mail.com");
}
