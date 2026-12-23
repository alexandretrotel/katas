// Article: Connection pooling
// Opening a connection costs one process on the server: we keep them and lend them.
// API: tokio Semaphore (acquire) · std Mutex<Vec> (pop, push) · AtomicU32 · sleep
use std::sync::Mutex;
use std::sync::atomic::{AtomicU32, Ordering};
use std::time::Duration;
use tokio::sync::Semaphore;
use tokio::time::sleep;

pub struct Pool {
    permits: Semaphore,    // how many queries at the same time
    idle: Mutex<Vec<u32>>, // the open connections that are free
    opened: AtomicU32,     // how many we opened in total
}

impl Pool {
    /// An empty pool that lends at most `max` connections.
    pub fn new(max: usize) -> Self {
        Pool {
            permits: Semaphore::new(max),
            idle: Mutex::new(Vec::new()),
            opened: AtomicU32::new(0),
        }
    }

    /// How many connections did we open since the start?
    pub fn opened(&self) -> u32 {
        self.opened.load(Ordering::Relaxed)
    }

    /// Runs a query of `ms` and returns the number of the connection it used:
    ///  1. wait for a permit (and keep it until the end)
    ///  2. take a free connection, or "open" one: opened + 1 gives its number (1, 2...)
    ///  3. sleep `ms`, then put the connection back in idle
    pub async fn query(&self, ms: u64) -> u32 {
        let _permit = self.permits.acquire().await.unwrap();
        let free = self.idle.lock().unwrap().pop();
        let connection = free.unwrap_or_else(|| self.opened.fetch_add(1, Ordering::Relaxed) + 1);
        sleep(Duration::from_millis(ms)).await;
        self.idle.lock().unwrap().push(connection);
        connection
    }
}
