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
        let text = text.trim().to_lowercase();
        if text.is_empty() {
            return Err(EmailError::Empty);
        }
        match text.split_once('@') {
            Some((user, domain)) if !user.is_empty() && !domain.is_empty() => Ok(Email(text)),
            _ => Err(EmailError::MissingAt),
        }
    }
}

impl Email {
    /// The whole address.
    pub fn as_str(&self) -> &str {
        &self.0
    }

    /// The part after the "@". The Email is valid, so there is no Option here.
    pub fn domain(&self) -> &str {
        self.0.split_once('@').map_or("", |(_, domain)| domain)
    }
}

/// Safe for the logs: hides the user. "ann@mail.com" → "***@mail.com"
impl fmt::Display for Email {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "***@{}", self.domain())
    }
}
