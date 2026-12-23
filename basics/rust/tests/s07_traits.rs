use basics_rust::s07_traits::*;

#[test]
fn test_display() {
    assert_eq!(Rgb(255, 0, 10).to_string(), "#ff000a");
}
#[test]
fn test_default() {
    assert_eq!(Rgb::default(), Rgb(0, 0, 0));
}
#[test]
fn test_from() {
    let gray: Rgb = 128.into();
    assert_eq!(gray, Rgb(128, 128, 128));
}
#[test]
fn test_from_str() {
    assert_eq!("#ff000a".parse(), Ok(Rgb(255, 0, 10)));
    for bad in ["ff000a", "#ff", "#gg0000", "#éééa"] {
        assert_eq!(bad.parse::<Rgb>(), Err("invalid color".into()));
    }
}
#[test]
fn test_countdown() {
    assert_eq!(Countdown(3).collect::<Vec<_>>(), [3, 2, 1]);
}
