// API: trait · generic <C: Clock> · Box<dyn Trait> · VecDeque
// The code depends on a trait, not on the real clock or the real network: easy to test.
use std::collections::VecDeque;
use std::time::{SystemTime, UNIX_EPOCH};

pub trait Clock {
    /// Seconds since 1970.
    fn now(&self) -> u64;
}

/// The real clock, for the real app.
pub struct SystemClock;

impl Clock for SystemClock {
    fn now(&self) -> u64 {
        SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_secs()
    }
}

/// Accepts at most `max` calls in the last `window` seconds.
pub struct RateLimiter<C: Clock> {
    clock: C,
    max: usize,
    window: u64,
    calls: VecDeque<u64>, // the time of each accepted call, oldest first
}

impl<C: Clock> RateLimiter<C> {
    /// A limiter with no calls yet.
    pub fn new(clock: C, max: usize, window: u64) -> Self {
        RateLimiter {
            clock,
            max,
            window,
            calls: VecDeque::new(),
        }
    }

    /// Removes the calls that are `window` seconds old or more.
    /// Then, if there is a free place: saves this call and returns true. If not, false.
    pub fn allow(&mut self) -> bool {
        let now = self.clock.now();
        while self.calls.front().is_some_and(|at| now - at >= self.window) {
            self.calls.pop_front();
        }
        if self.calls.len() >= self.max {
            return false;
        }
        self.calls.push_back(now);
        true
    }
}

pub trait Notifier {
    fn send(&self, text: &str) -> Result<(), String>;
}

/// Sends the text with every notifier (email, SMS...), and returns the errors.
/// `dyn` because the list has different types.
pub fn notify_all(notifiers: &[Box<dyn Notifier>], text: &str) -> Vec<String> {
    notifiers
        .iter()
        .filter_map(|notifier| notifier.send(text).err())
        .collect()
}
