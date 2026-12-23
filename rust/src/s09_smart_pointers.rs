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
    todo!()
}

/// A shared log: many owners, and you can change it behind a &.
pub type Log = Rc<RefCell<Vec<String>>>;

/// An empty log.
pub fn new_log() -> Log {
    todo!()
}

/// Adds a line. Note: &Log, not &mut Log.
pub fn write(log: &Log, line: &str) {
    todo!()
}

/// A second owner of the SAME log.
pub fn share(log: &Log) -> Log {
    todo!()
}

/// How many owners?
pub fn owners(log: &Log) -> usize {
    todo!()
}

/// A Weak link to the parent avoids a cycle, and so a memory leak.
pub struct Child {
    pub parent: Weak<String>,
}

/// A child linked to `parent`, but it does not own it.
pub fn child_of(parent: &Rc<String>) -> Child {
    todo!()
}

/// The name of the parent, if it still exists.
pub fn parent_name(child: &Child) -> Option<String> {
    todo!()
}
