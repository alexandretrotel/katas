// API: filter · map · sum · enumerate · zip · fold · partition · position · any / all · flat_map · take_while · max_by_key

/// Sum of the squares of the even numbers.
pub fn sum_even_squares(numbers: &[i32]) -> i32 {
    numbers.iter().filter(|n| *n % 2 == 0).map(|n| n * n).sum()
}

/// ["a", "b"] → ["1. a", "2. b"]
pub fn numbered(items: &[&str]) -> Vec<String> {
    items
        .iter()
        .enumerate()
        .map(|(i, item)| format!("{}. {item}", i + 1))
        .collect()
}

/// Dot product: [1, 2] · [3, 4] = 11
pub fn dot(a: &[i32], b: &[i32]) -> i32 {
    a.iter().zip(b).map(|(x, y)| x * y).sum()
}

/// (even, odd), in one pass.
pub fn split_parity(numbers: Vec<i32>) -> (Vec<i32>, Vec<i32>) {
    numbers.into_iter().partition(|n| n % 2 == 0)
}

/// Index of the first negative number.
pub fn first_negative(numbers: &[i32]) -> Option<usize> {
    numbers.iter().position(|n| *n < 0)
}

/// All the words of all the lines.
pub fn all_words<'a>(lines: &[&'a str]) -> Vec<&'a str> {
    lines
        .iter()
        .flat_map(|line| line.split_whitespace())
        .collect()
}

/// The items up to the first 0 (not included).
pub fn until_zero(numbers: &[i32]) -> Vec<i32> {
    numbers.iter().copied().take_while(|n| *n != 0).collect()
}

/// The longest word.
pub fn longest<'a>(words: &[&'a str]) -> Option<&'a str> {
    words.iter().copied().max_by_key(|w| w.len())
}
