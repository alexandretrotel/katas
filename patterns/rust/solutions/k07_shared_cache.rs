// API: #[derive(Clone)] on a struct with an Arc · Mutex<HashMap> · entry().or_default() · OnceLock · AtomicU64
// A handle that is cheap to clone: every clone uses the same data. Many crates do this.
use std::collections::HashMap;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Arc, Mutex, OnceLock};

#[derive(Clone, Default)]
pub struct Cache {
    shared: Arc<Shared>,
}

#[derive(Default)]
struct Shared {
    entries: Mutex<HashMap<String, Arc<OnceLock<u64>>>>,
    computed: AtomicU64, // how many times we called `compute`
}

impl Cache {
    /// The cell for this key, or a new empty one. Release the lock before you return.
    fn cell(&self, key: &str) -> Arc<OnceLock<u64>> {
        let mut entries = self.shared.entries.lock().unwrap();
        Arc::clone(entries.entry(key.to_string()).or_default())
    }

    /// The value in the cache, or the result of compute(). Two threads with the same key
    /// call compute only once, and a slow key does not block the other keys.
    /// Count each call to compute.
    pub fn get_or_compute(&self, key: &str, compute: impl FnOnce() -> u64) -> u64 {
        *self.cell(key).get_or_init(|| {
            self.shared.computed.fetch_add(1, Ordering::Relaxed);
            compute()
        })
    }

    /// How many times did we call compute?
    pub fn computed(&self) -> u64 {
        self.shared.computed.load(Ordering::Relaxed)
    }
}
