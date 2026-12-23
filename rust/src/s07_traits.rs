// API: Display · Default · From / Into · FromStr (parse) · Iterator · write! · u8::from_str_radix
use std::fmt;
use std::str::FromStr;

#[derive(Debug, PartialEq, Clone, Copy)]
pub struct Rgb(pub u8, pub u8, pub u8);

/// Rgb(255, 0, 10) prints "#ff000a". Format: {:02x}
impl fmt::Display for Rgb {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        todo!()
    }
}

/// Black.
impl Default for Rgb {
    fn default() -> Self {
        todo!()
    }
}

/// A gray: 128 → Rgb(128, 128, 128)
impl From<u8> for Rgb {
    fn from(level: u8) -> Self {
        todo!()
    }
}

/// "#ff000a" → Ok(Rgb(255, 0, 10)). Anything else → Err("invalid color").
impl FromStr for Rgb {
    type Err = String;

    fn from_str(text: &str) -> Result<Self, Self::Err> {
        todo!()
    }
}

/// Countdown: Countdown(3) gives 3, 2, 1.
pub struct Countdown(pub u32);

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        todo!()
    }
}
