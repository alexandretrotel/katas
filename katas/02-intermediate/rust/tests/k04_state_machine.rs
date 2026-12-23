use intermediate_rust::k04_state_machine::*;

fn cart() -> Order {
    Order::Cart {
        items: vec!["book".into()],
    }
}
fn paid() -> Order {
    Order::Paid {
        items: vec!["book".into()],
        receipt: 7,
    }
}
fn ship() -> Event {
    Event::Ship {
        tracking: "T1".into(),
    }
}
#[test]
fn test_apply() {
    assert_eq!(cart().apply(Event::Pay { receipt: 7 }), Ok(paid()));
    assert_eq!(
        paid().apply(ship()),
        Ok(Order::Shipped {
            tracking: "T1".into()
        })
    );
    assert_eq!(cart().apply(Event::Cancel), Ok(Order::Canceled));
    assert_eq!(paid().apply(Event::Cancel), Ok(Order::Canceled));
}
#[test]
fn test_apply_refused() {
    assert_eq!(cart().apply(ship()), Err(ship()));
    assert_eq!(Order::Canceled.apply(Event::Cancel), Err(Event::Cancel));
    let empty = Order::Cart { items: vec![] };
    assert_eq!(
        empty.apply(Event::Pay { receipt: 1 }),
        Err(Event::Pay { receipt: 1 })
    );
}
#[test]
fn test_is_final() {
    assert!(Order::Canceled.is_final());
    assert!(!paid().is_final());
}
#[test]
fn test_replay() {
    let events = vec![Event::Pay { receipt: 7 }, ship()];
    assert_eq!(
        replay(cart(), events),
        Ok(Order::Shipped {
            tracking: "T1".into()
        })
    );
    assert_eq!(replay(cart(), vec![ship(), Event::Cancel]), Err(ship()));
}
