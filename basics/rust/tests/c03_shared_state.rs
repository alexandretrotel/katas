use basics_rust::c03_shared_state::*;

#[test]
fn test_count() {
    assert_eq!(count(4, 1000), 4000);
}
#[test]
fn test_cache() {
    let cache = Cache::default();
    std::thread::scope(|s| {
        s.spawn(|| cache.set("a", "1"));
        s.spawn(|| cache.set("b", "2"));
    });
    assert_eq!(cache.get("a").as_deref(), Some("1"));
    assert_eq!(cache.get("b").as_deref(), Some("2"));
    assert_eq!(cache.get("c"), None);
}
