use advanced_postgres::p03_mvcc::*;

fn snapshot() -> Snapshot {
    Snapshot {
        xmin: 820,
        xmax: 824,
        running: vec![820, 822],
    }
}
#[test]
fn test_parse_snapshot() {
    assert_eq!(parse_snapshot("820:824:820,822"), Some(snapshot()));
    assert_eq!(
        parse_snapshot("820:820:"),
        Some(Snapshot {
            xmin: 820,
            xmax: 820,
            running: vec![]
        })
    );
    assert_eq!(parse_snapshot("820"), None);
}
#[test]
fn test_is_finished() {
    let finished = [819, 820, 821, 822, 823, 824].map(|xid| is_finished(&snapshot(), xid));
    assert_eq!(finished, [true, false, true, false, true, false]);
}
#[test]
fn test_is_visible() {
    let visible = |xmin, xmax| {
        is_visible(
            &snapshot(),
            &Version {
                xmin,
                xmax,
                name: "",
            },
        )
    };
    assert!(visible(790, 0));
    assert!(!visible(790, 813)); // replaced before the snapshot
    assert!(visible(790, 822)); // the delete is still running
    assert!(!visible(822, 0)); // the insert is still running
}
#[test]
fn test_update() {
    let mut versions = vec![Version {
        xmin: 790,
        xmax: 0,
        name: "Ann",
    }];
    update(&mut versions, 813, "Anna");
    assert_eq!(
        versions,
        [
            Version {
                xmin: 790,
                xmax: 813,
                name: "Ann"
            },
            Version {
                xmin: 813,
                xmax: 0,
                name: "Anna"
            }
        ]
    );
}
