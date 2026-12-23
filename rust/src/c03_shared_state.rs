// API: Arc (clone) · Mutex (lock) · RwLock (read, write)
use std::collections::HashMap;
use std::sync::{Arc, Mutex, RwLock};
use std::thread;

/// `threads` threads each add 1 to the same counter, `times` times. Returns the total.
pub fn count(threads: usize, times: usize) -> usize {
    todo!()
}

/// Many readers OR one writer.
#[derive(Default)]
pub struct Cache {
    data: RwLock<HashMap<String, String>>,
}

impl Cache {
    /// &self and not &mut self: the lock lets you change the data.
    pub fn set(&self, key: &str, value: &str) {
        todo!()
    }

    /// Clones the value to release the lock right away.
    pub fn get(&self, key: &str) -> Option<String> {
        todo!()
    }
}
