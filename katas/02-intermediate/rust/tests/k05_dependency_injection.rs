use intermediate_rust::k05_dependency_injection::*;
use std::cell::{Cell, RefCell};
use std::rc::Rc;

struct FakeClock(Rc<Cell<u64>>);
impl Clock for FakeClock {
    fn now(&self) -> u64 {
        self.0.get()
    }
}
struct Email(Rc<RefCell<Vec<String>>>);
impl Notifier for Email {
    fn send(&self, text: &str) -> Result<(), String> {
        self.0.borrow_mut().push(text.to_string());
        Ok(())
    }
}
struct Broken;
impl Notifier for Broken {
    fn send(&self, _: &str) -> Result<(), String> {
        Err("no network".into())
    }
}
#[test]
fn test_system_clock() {
    assert!(SystemClock.now() > 1_700_000_000);
}
#[test]
fn test_rate_limiter() {
    let time = Rc::new(Cell::new(100));
    let mut limiter = RateLimiter::new(FakeClock(time.clone()), 2, 10);
    assert_eq!(
        [limiter.allow(), limiter.allow(), limiter.allow()],
        [true, true, false]
    );
    time.set(109);
    assert!(!limiter.allow());
    time.set(110);
    assert_eq!(
        [limiter.allow(), limiter.allow(), limiter.allow()],
        [true, true, false]
    );
}
#[test]
fn test_notify_all() {
    let sent = Rc::new(RefCell::new(vec![]));
    let notifiers: Vec<Box<dyn Notifier>> = vec![Box::new(Broken), Box::new(Email(sent.clone()))];
    assert_eq!(notify_all(&notifiers, "hi"), ["no network"]);
    assert_eq!(*sent.borrow(), ["hi"]);
}
