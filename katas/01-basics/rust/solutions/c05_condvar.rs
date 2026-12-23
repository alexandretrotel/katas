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
        *self.open.lock().unwrap() = true;
        self.changed.notify_all();
    }

    /// Sleeps while the gate is closed, without using the CPU.
    pub fn wait(&self) {
        let guard = self.open.lock().unwrap();
        let _guard = self.changed.wait_while(guard, |open| !*open).unwrap();
    }

    /// Same thing, but gives up after `ms`. Returns true if the gate is open.
    pub fn wait_at_most(&self, ms: u64) -> bool {
        let guard = self.open.lock().unwrap();
        let limit = Duration::from_millis(ms);
        let (open, _) = self
            .changed
            .wait_timeout_while(guard, limit, |open| !*open)
            .unwrap();
        *open
    }
}
