// API: Display · Default · From / Into · FromStr (parse) · Iterator · write! · u8::from_str_radix
use std::fmt;
use std::str::FromStr;

#[derive(Debug, PartialEq, Clone, Copy)]
pub struct Rgb(pub u8, pub u8, pub u8);

/// Rgb(255, 0, 10) prints "#ff000a". Format: {:02x}
impl fmt::Display for Rgb {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "#{:02x}{:02x}{:02x}", self.0, self.1, self.2)
    }
}

/// Black.
impl Default for Rgb {
    fn default() -> Self {
        Rgb(0, 0, 0)
    }
}

/// A gray: 128 → Rgb(128, 128, 128)
impl From<u8> for Rgb {
    fn from(level: u8) -> Self {
        Rgb(level, level, level)
    }
}

/// "#ff000a" → Ok(Rgb(255, 0, 10)). Anything else → Err("invalid color").
impl FromStr for Rgb {
    type Err = String;

    fn from_str(text: &str) -> Result<Self, Self::Err> {
        let hex = text
            .strip_prefix('#')
            .filter(|h| h.len() == 6)
            .ok_or("invalid color")?;
        let channel = |i| {
            let digits = hex.get(i..i + 2).ok_or("invalid color")?;
            u8::from_str_radix(digits, 16).map_err(|_| "invalid color")
        };
        Ok(Rgb(channel(0)?, channel(2)?, channel(4)?))
    }
}

/// Countdown: Countdown(3) gives 3, 2, 1.
pub struct Countdown(pub u32);

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.0 == 0 {
            return None;
        }
        self.0 -= 1;
        Some(self.0 + 1)
    }
}
