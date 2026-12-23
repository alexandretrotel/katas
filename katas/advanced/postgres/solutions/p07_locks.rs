// Article: Locks
// API: HashMap::get · matches! or comparing enums · while let · sort

/// Three of the eight table locks.
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Lock {
    AccessShare,     // SELECT
    RowExclusive,    // INSERT, UPDATE, DELETE
    AccessExclusive, // most ALTER TABLE
}

/// Do the two locks conflict? AccessExclusive blocks everything, even a SELECT.
/// The other two can work together.
pub fn conflicts(a: Lock, b: Lock) -> bool {
    a == Lock::AccessExclusive || b == Lock::AccessExclusive
}

/// The lock queue: a request waits if it conflicts with a lock
/// that is already taken (held) OR with a request that came before it (waiting).
/// This is why an ALTER TABLE that waits blocks all the SELECTs after it.
pub fn must_wait(held: &[Lock], waiting: &[Lock], request: Lock) -> bool {
    held.iter()
        .chain(waiting)
        .any(|lock| conflicts(*lock, request))
}

use std::collections::HashMap;

/// waits[a] = b: process a waits for b. Follow the chain from `pid`:
/// if it comes back to `pid`, it is a deadlock → the processes in the cycle, in order.
/// Be careful not to loop forever on a cycle that does not contain `pid`.
pub fn find_deadlock(waits: &HashMap<u32, u32>, pid: u32) -> Option<Vec<u32>> {
    let mut chain = vec![pid];
    while let Some(&next) = waits.get(chain.last()?) {
        if next == pid {
            return Some(chain);
        }
        if chain.contains(&next) {
            return None;
        }
        chain.push(next);
    }
    None
}

/// The solution: always lock the rows in the same order (smallest id first).
pub fn safe_order(mut ids: Vec<u32>) -> Vec<u32> {
    ids.sort();
    ids
}
