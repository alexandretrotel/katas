// Syntax: match · slice patterns ["GET", key] · ranges 1..=9 · matches! · if let · let … else

#[derive(Debug, PartialEq)]
pub enum Command {
    Get(String),
    Set { key: String, value: String },
    Quit,
}

/// "GET a" → Get, "SET a 1" → Set, "QUIT" → Quit, anything else → None.
/// Tip: collect the words in a Vec<&str>, then match on words.as_slice().
pub fn parse(line: &str) -> Option<Command> {
    let words: Vec<&str> = line.split_whitespace().collect();
    match words.as_slice() {
        ["GET", key] => Some(Command::Get(key.to_string())),
        ["SET", key, value] => Some(Command::Set {
            key: key.to_string(),
            value: value.to_string(),
        }),
        ["QUIT"] => Some(Command::Quit),
        _ => None,
    }
}

/// Does the command change data? On one line, with matches!
pub fn is_write(command: &Command) -> bool {
    matches!(command, Command::Set { .. })
}

/// The key of the command. Put Get and Set in one arm with |.
pub fn key(command: &Command) -> Option<&str> {
    match command {
        Command::Get(key) | Command::Set { key, .. } => Some(key),
        Command::Quit => None,
    }
}

/// 200-299 "ok", 400-499 "client", 500-599 "server", if not "other"
pub fn status_kind(status: u16) -> &'static str {
    match status {
        200..=299 => "ok",
        400..=499 => "client",
        500..=599 => "server",
        _ => "other",
    }
}

/// "ann@mail.com" → "mail.com"; no @ → "?" (with let … else)
pub fn domain(email: &str) -> &str {
    let Some((_, domain)) = email.split_once('@') else {
        return "?";
    };
    domain
}
