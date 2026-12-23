// API: VecDeque (push_back, pop_front, rotate_left) · BinaryHeap (push, pop) · Reverse
use std::cmp::Reverse;
use std::collections::{BinaryHeap, VecDeque};

/// Adds `line` to the history, and keeps at most `max` lines (the newest ones).
pub fn remember(history: &mut VecDeque<String>, line: &str, max: usize) {
    history.push_back(line.to_string());
    while history.len() > max {
        history.pop_front();
    }
}

/// Round robin: returns the first server and puts it back at the end.
pub fn next_server(servers: &mut VecDeque<String>) -> Option<String> {
    let server = servers.pop_front()?;
    servers.push_back(server.clone());
    Some(server)
}

/// Takes out the tasks (priority, name), from the highest priority to the lowest.
pub fn by_priority(tasks: Vec<(u32, &str)>) -> Vec<&str> {
    let mut heap = BinaryHeap::from(tasks);
    let mut order = Vec::new();
    while let Some((_, name)) = heap.pop() {
        order.push(name);
    }
    order
}

/// The next timer to fire: BinaryHeap gives the BIGGEST first,
/// so we put Reverse values in it. Removes and returns the smallest time.
pub fn next_timer(timers: &mut BinaryHeap<Reverse<u64>>) -> Option<u64> {
    timers.pop().map(|Reverse(at)| at)
}
