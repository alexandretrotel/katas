// API: Box · Rc (clone, strong_count) · RefCell (borrow, borrow_mut) · Weak (downgrade, upgrade)
use std::cell::RefCell;
use std::rc::{Rc, Weak};

/// A recursive type needs Box to have a known size.
pub enum List {
    Node(i32, Box<List>),
    End,
}

/// Sum of the list, with a recursive match.
pub fn sum(list: &List) -> i32 {
    match list {
        List::Node(value, next) => value + sum(next),
        List::End => 0,
    }
}

/// A shared log: many owners, and you can change it behind a &.
pub type Log = Rc<RefCell<Vec<String>>>;

/// An empty log.
pub fn new_log() -> Log {
    Rc::new(RefCell::new(Vec::new()))
}

/// Adds a line. Note: &Log, not &mut Log.
pub fn write(log: &Log, line: &str) {
    log.borrow_mut().push(line.to_string());
}

/// A second owner of the SAME log.
pub fn share(log: &Log) -> Log {
    Rc::clone(log)
}

/// How many owners?
pub fn owners(log: &Log) -> usize {
    Rc::strong_count(log)
}

/// A Weak link to the parent avoids a cycle, and so a memory leak.
pub struct Child {
    pub parent: Weak<String>,
}

/// A child linked to `parent`, but it does not own it.
pub fn child_of(parent: &Rc<String>) -> Child {
    Child {
        parent: Rc::downgrade(parent),
    }
}

/// The name of the parent, if it still exists.
pub fn parent_name(child: &Child) -> Option<String> {
    child.parent.upgrade().map(|p| p.to_string())
}
