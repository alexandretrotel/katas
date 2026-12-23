// Learn: an enum where each state has its own data · methods that take `self` · match on (state, event)
// A receipt exists only when the order is paid: a wrong state cannot exist.

#[derive(Debug, PartialEq, Clone)]
pub enum Order {
    Cart { items: Vec<String> },
    Paid { items: Vec<String>, receipt: u32 },
    Shipped { tracking: String },
    Canceled,
}

#[derive(Debug, PartialEq)]
pub enum Event {
    Pay { receipt: u32 },
    Ship { tracking: String },
    Cancel,
}

impl Order {
    /// Moves to the next state. `self` is consumed: the old state does not exist anymore.
    ///   Cart + Pay → Paid (only if there is at least one item)
    ///   Paid + Ship → Shipped
    ///   Cart or Paid + Cancel → Canceled
    ///   anything else → Err with the event we refused
    pub fn apply(self, event: Event) -> Result<Order, Event> {
        match (self, event) {
            (Order::Cart { items }, Event::Pay { receipt }) if !items.is_empty() => {
                Ok(Order::Paid { items, receipt })
            }
            (Order::Paid { .. }, Event::Ship { tracking }) => Ok(Order::Shipped { tracking }),
            (Order::Cart { .. } | Order::Paid { .. }, Event::Cancel) => Ok(Order::Canceled),
            (_, event) => Err(event),
        }
    }

    /// Shipped and Canceled are final: no event can change them.
    pub fn is_final(&self) -> bool {
        matches!(self, Order::Shipped { .. } | Order::Canceled)
    }
}

/// Applies all the events, one after the other. Stops at the first error. (try_fold does it in one line.)
pub fn replay(start: Order, events: Vec<Event>) -> Result<Order, Event> {
    events.into_iter().try_fold(start, Order::apply)
}
