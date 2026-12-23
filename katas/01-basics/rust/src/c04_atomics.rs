// API: AtomicU64 / AtomicBool (fetch_add, load, store, swap) · Ordering · LazyLock · OnceLock (get_or_init)
use std::collections::HashMap;
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use std::sync::{LazyLock, OnceLock};

static NEXT_ID: AtomicU64 = AtomicU64::new(1);

/// A different ID on each call (1, 2, 3...), without a Mutex. Relaxed is enough.
pub fn next_id() -> u64 {
    todo!()
}

/// A stop flag shared between threads.
#[derive(Default)]
pub struct StopFlag(AtomicBool);

impl StopFlag {
    /// Raises the flag. Returns true only on the first call (swap).
    pub fn stop(&self) -> bool {
        todo!()
    }

    /// Is the flag raised?
    pub fn is_stopped(&self) -> bool {
        todo!()
    }
}

/// A global table { "js": "JavaScript", "rs": "Rust" }, built on the first read.
static LANGUAGES: LazyLock<HashMap<&str, &str>> = LazyLock::new(|| todo!());

/// "rs" → Some("Rust"), read from LANGUAGES.
pub fn language(extension: &str) -> Option<&'static str> {
    todo!()
}

/// Calls `load` only the first time; after that, returns the saved value.
pub fn config(cell: &OnceLock<String>, load: fn() -> String) -> &str {
    todo!()
}
