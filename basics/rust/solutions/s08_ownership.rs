// API: &mut · std::mem::{take, replace, swap} · Cow (Borrowed, Owned) · lifetimes
use std::borrow::Cow;
use std::mem;

/// Adds "!" at the end, in place.
pub fn exclaim(text: &mut String) {
    text.push('!');
}

/// The longest of the two (a if they are equal). You write the body;
/// look at why the signature needs 'a.
pub fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if b.len() > a.len() { b } else { a }
}

/// Returns the content of the buffer and leaves an empty Vec in its place, without a clone.
pub fn flush(buffer: &mut Vec<String>) -> Vec<String> {
    mem::take(buffer)
}

/// Puts `new` in place of the name, and returns the old one, without a clone.
pub fn rename(name: &mut String, new: String) -> String {
    mem::replace(name, new)
}

/// Swaps the two values.
pub fn exchange(a: &mut String, b: &mut String) {
    mem::swap(a, b);
}

/// Replaces the spaces with "-". Allocates ONLY if there is a space:
/// if not, returns Cow::Borrowed.
pub fn slug(title: &str) -> Cow<'_, str> {
    if title.contains(' ') {
        Cow::Owned(title.replace(' ', "-"))
    } else {
        Cow::Borrowed(title)
    }
}
