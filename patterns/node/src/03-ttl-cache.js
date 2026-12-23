// API: Map (get, set, delete) · Date.now · promise.catch
// TTL = time to live: a value that is too old does not exist anymore.

export class TtlCache {
  #entries = new Map(); // key → { value, expiresAt }

  // `now` is a parameter, so the tests can control the clock.
  constructor(ttl, now = Date.now) {
    this.ttl = ttl;
    this.now = now;
  }

  // Saves the value for `ttl` milliseconds.
  set(key, value) {
    throw new Error("TODO");
  }

  // The value, or undefined if it is missing or too old. Deletes it if it is too old.
  get(key) {
    throw new Error("TODO");
  }

  // Removes the value now.
  delete(key) {
    throw new Error("TODO");
  }
}

// Returns the promise in the cache, or calls load() and saves its PROMISE right away:
// two calls at the same time make only one request.
// If load fails, remove it from the cache, so the next call can try again.
export function getOrLoad(cache, key, load) {
  throw new Error("TODO");
}
