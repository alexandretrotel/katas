// Article: Shared buffers
// The page cache of Postgres and how it picks a page to remove ("clock sweep").
// API: iter_mut().find · Option · % (circular index) · std::cmp::min

#[derive(Debug, Clone, Default)]
pub struct Slot {
    pub page: Option<u32>,
    pub usage: u8, // between 0 and 5
}

pub struct Buffers {
    pub slots: Vec<Slot>,
    pub hand: usize, // the hand of the clock
}

impl Buffers {
    // given
    pub fn new(size: usize) -> Self {
        Buffers {
            slots: vec![Slot::default(); size],
            hand: 0,
        }
    }

    /// Is the page in the cache? If yes, usage + 1 (5 at most) and true.
    pub fn hit(&mut self, page: u32) -> bool {
        match self.slots.iter_mut().find(|slot| slot.page == Some(page)) {
            Some(slot) => {
                slot.usage = (slot.usage + 1).min(5);
                true
            }
            None => false,
        }
    }

    /// Picks the slot to free. The hand moves one slot each time (and goes back to 0):
    /// usage 0 → this is the one, return its index; if not, usage - 1, and continue.
    pub fn evict(&mut self) -> usize {
        loop {
            let index = self.hand;
            self.hand = (self.hand + 1) % self.slots.len();
            if self.slots[index].usage == 0 {
                return index;
            }
            self.slots[index].usage -= 1;
        }
    }

    /// Reads a page. In the cache: true. If not: put it in the slot we just freed
    /// with usage 1, and return false.
    pub fn read(&mut self, page: u32) -> bool {
        if self.hit(page) {
            return true;
        }
        let index = self.evict();
        self.slots[index] = Slot {
            page: Some(page),
            usage: 1,
        };
        false
    }
}
