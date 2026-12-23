// API: Condvar (wait_while, wait_timeout_while, notify_all) · Mutex
use std::sync::{Condvar, Mutex};
use std::time::Duration;

/// A gate: the threads wait until someone opens it.
#[derive(Default)]
pub struct Gate {
    open: Mutex<bool>,
    changed: Condvar,
}

impl Gate {
    /// Opens the gate and wakes everyone up.
    pub fn open(&self) {
        todo!()
    }

    /// Sleeps while the gate is closed, without using the CPU.
    pub fn wait(&self) {
        todo!()
    }

    /// Same thing, but gives up after `ms`. Returns true if the gate is open.
    pub fn wait_at_most(&self, ms: u64) -> bool {
        todo!()
    }
}
