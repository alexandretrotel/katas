// API: methods that take `mut self` and return Self · impl Into<String> · Option for what is missing
// The builder pattern: create a big struct step by step, with default values.

#[derive(Debug, PartialEq)]
pub struct Request {
    pub url: String,
    pub method: String,
    pub headers: Vec<(String, String)>,
    pub timeout_ms: u64,
}

#[derive(Default)]
pub struct RequestBuilder {
    url: Option<String>,
    method: Option<String>,
    headers: Vec<(String, String)>,
    timeout_ms: Option<u64>,
}

impl RequestBuilder {
    /// Saves the url. `impl Into<String>` accepts a &str or a String.
    pub fn url(mut self, url: impl Into<String>) -> Self {
        todo!()
    }

    /// Saves the method.
    pub fn method(mut self, method: impl Into<String>) -> Self {
        todo!()
    }

    /// Adds one header. We can call it many times.
    pub fn header(mut self, name: &str, value: &str) -> Self {
        todo!()
    }

    /// Saves the timeout.
    pub fn timeout_ms(mut self, ms: u64) -> Self {
        todo!()
    }

    /// Creates the Request. Defaults: method "GET", timeout 5000.
    /// No url → Err("url is missing"). Timeout of 0 → Err("timeout must be more than 0").
    pub fn build(self) -> Result<Request, String> {
        todo!()
    }
}
