use advanced_postgres::p04_shared_buffers::*;

fn buffers(slots: &[(u32, u8)]) -> Buffers {
    let slots = slots
        .iter()
        .map(|&(page, usage)| Slot {
            page: Some(page),
            usage,
        })
        .collect();
    Buffers { slots, hand: 0 }
}
#[test]
fn test_hit() {
    let mut buffers = buffers(&[(10, 1), (11, 5)]);
    assert!(buffers.hit(10) && buffers.hit(11));
    assert!(!buffers.hit(12));
    assert_eq!((buffers.slots[0].usage, buffers.slots[1].usage), (2, 5));
}
#[test]
fn test_evict() {
    let mut buffers = buffers(&[(10, 2), (11, 1), (12, 3)]);
    assert_eq!(buffers.evict(), 1);
    assert_eq!(
        buffers.slots.iter().map(|s| s.usage).collect::<Vec<_>>(),
        [0, 0, 2]
    );
    assert_eq!(buffers.hand, 2);
}
#[test]
fn test_read() {
    let mut buffers = Buffers::new(2);
    assert_eq!(
        [1, 2, 1, 3, 1].map(|page| buffers.read(page)),
        [false, false, true, false, true]
    );
}
