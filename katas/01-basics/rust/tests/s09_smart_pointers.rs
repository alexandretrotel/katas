use basics_rust::s09_smart_pointers::*;
use std::cell::RefCell;
use std::rc::{Rc, Weak};

fn log() -> Log {
    Rc::new(RefCell::new(vec![]))
}
#[test]
fn test_sum() {
    let list = List::Node(1, Box::new(List::Node(2, Box::new(List::End))));
    assert_eq!(sum(&list), 3);
}
#[test]
fn test_new_log() {
    assert!(new_log().borrow().is_empty());
}
#[test]
fn test_write() {
    let log = log();
    write(&log, "one");
    assert_eq!(*log.borrow(), ["one"]);
}
#[test]
fn test_share() {
    let log = log();
    assert!(Rc::ptr_eq(&log, &share(&log)));
}
#[test]
fn test_owners() {
    let log = log();
    let _other = Rc::clone(&log);
    assert_eq!(owners(&log), 2);
}
#[test]
fn test_child_of() {
    let parent = Rc::new("Ann".to_string());
    let child = child_of(&parent);
    assert_eq!(Rc::strong_count(&parent), 1);
    assert!(child.parent.upgrade().is_some());
}
#[test]
fn test_parent_name() {
    let parent = Rc::new("Ann".to_string());
    let child = Child {
        parent: Rc::downgrade(&parent),
    };
    assert_eq!(parent_name(&child).as_deref(), Some("Ann"));
    drop(parent);
    assert_eq!(parent_name(&child), None);
    assert_eq!(
        parent_name(&Child {
            parent: Weak::new()
        }),
        None
    );
}
