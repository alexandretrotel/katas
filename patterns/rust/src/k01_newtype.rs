// API: TryFrom · Display · enum for the errors · split_once
// The newtype pattern: a String can be anything, but an Email is always valid.
use std::fmt;

#[derive(Debug, PartialEq)]
pub enum EmailError {
    Empty,
    MissingAt,
}

/// The String is private: outside of this file, the only way to create an Email is try_from.
#[derive(Debug, PartialEq, Clone)]
pub struct Email(String);

/// Removes the spaces around the text and changes it to lower case.
/// Nothing left → Empty. No "@", or nothing on one side of it → MissingAt.
impl TryFrom<&str> for Email {
    type Error = EmailError;

    fn try_from(text: &str) -> Result<Self, Self::Error> {
        todo!()
    }
}

impl Email {
    /// The whole address.
    pub fn as_str(&self) -> &str {
        todo!()
    }

    /// The part after the "@". The Email is valid, so there is no Option here.
    pub fn domain(&self) -> &str {
        todo!()
    }
}

/// Safe for the logs: hides the user. "ann@mail.com" → "***@mail.com"
impl fmt::Display for Email {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        todo!()
    }
}
