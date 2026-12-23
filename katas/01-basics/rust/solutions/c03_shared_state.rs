// API: Arc (clone) · Mutex (lock) · RwLock (read, write)
use std::collections::HashMap;
use std::sync::{Arc, Mutex, RwLock};
use std::thread;

/// `threads` threads each add 1 to the same counter, `times` times. Returns the total.
pub fn count(threads: usize, times: usize) -> usize {
    let counter = Arc::new(Mutex::new(0));
    let handles: Vec<_> = (0..threads)
        .map(|_| {
            let counter = Arc::clone(&counter);
            thread::spawn(move || {
                for _ in 0..times {
                    *counter.lock().unwrap() += 1;
                }
            })
        })
        .collect();
    for handle in handles {
        handle.join().unwrap();
    }
    *counter.lock().unwrap()
}

/// Many readers OR one writer.
#[derive(Default)]
pub struct Cache {
    data: RwLock<HashMap<String, String>>,
}

impl Cache {
    /// &self and not &mut self: the lock lets you change the data.
    pub fn set(&self, key: &str, value: &str) {
        self.data
            .write()
            .unwrap()
            .insert(key.to_string(), value.to_string());
    }

    /// Clones the value to release the lock right away.
    pub fn get(&self, key: &str) -> Option<String> {
        self.data.read().unwrap().get(key).cloned()
    }
}
