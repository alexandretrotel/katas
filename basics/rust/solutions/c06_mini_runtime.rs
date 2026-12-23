// The std gives you Future, Context and Waker, but no runtime. Here is a very small one:
// Tokio does the same job, with many more features.
// API: Future::poll · Poll · Context::waker · Wake · pin! · thread::park / unpark
use std::future::Future;
use std::pin::{Pin, pin};
use std::sync::Arc;
use std::task::{Context, Poll, Wake, Waker};
use std::thread::{self, Thread};

/// A future that is ready after `n` pending polls.
pub struct ReadyAfter(pub u32);

impl Future for ReadyAfter {
    type Output = &'static str;

    /// At 0: Ready("ready"). If not: remove 1, ask to be polled again
    /// (cx.waker().wake_by_ref()) and return Pending.
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
        if self.0 == 0 {
            return Poll::Ready("ready");
        }
        self.0 -= 1;
        cx.waker().wake_by_ref();
        Poll::Pending
    }
}

/// A waker that wakes up a sleeping thread.
pub struct ThreadWaker(pub Thread);

impl Wake for ThreadWaker {
    fn wake(self: Arc<Self>) {
        self.0.unpark();
    }
}

/// Runs a future on the current thread:
///  1. pin it with pin!
///  2. create a Waker: Waker::from(Arc::new(ThreadWaker(thread::current())))
///  3. loop: poll; Ready → return; Pending → thread::park()
pub fn block_on<F: Future>(future: F) -> F::Output {
    let mut future = pin!(future);
    let waker = Waker::from(Arc::new(ThreadWaker(thread::current())));
    let mut cx = Context::from_waker(&waker);
    loop {
        match future.as_mut().poll(&mut cx) {
            Poll::Ready(output) => return output,
            Poll::Pending => thread::park(),
        }
    }
}
