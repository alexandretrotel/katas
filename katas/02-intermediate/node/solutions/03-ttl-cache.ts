// API: Map (get, set, delete) · Date.now · promise.catch
// TTL = time to live: a value that is too old does not exist anymore.

type Cache<V> = {
  get(key: string): V | undefined;
  set(key: string, value: V): void;
  delete(key: string): void;
};

type Entry<V> = { value: V; expiresAt: number };

export class TtlCache<V> {
  #entries = new Map<string, Entry<V>>();
  ttl: number;
  now: () => number;

  // `now` is a parameter, so the tests can control the clock.
  constructor(ttl: number, now: () => number = Date.now) {
    this.ttl = ttl;
    this.now = now;
  }

  // Saves the value for `ttl` milliseconds.
  set(key: string, value: V): void {
    this.#entries.set(key, { value, expiresAt: this.now() + this.ttl });
  }

  // The value, or undefined if it is missing or too old. Deletes it if it is too old.
  get(key: string): V | undefined {
    const entry = this.#entries.get(key);
    if (!entry) return undefined;
    if (this.now() < entry.expiresAt) return entry.value;
    this.#entries.delete(key);
    return undefined;
  }

  // Removes the value now.
  delete(key: string): void {
    this.#entries.delete(key);
  }
}

// Returns the promise in the cache, or calls load() and saves its PROMISE right away:
// two calls at the same time make only one request.
// If load fails, remove it from the cache, so the next call can try again.
export function getOrLoad<T>(
  cache: Cache<Promise<T>>,
  key: string,
  load: () => Promise<T>,
): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached;
  const promise = load();
  cache.set(key, promise);
  promise.catch(() => cache.delete(key));
  return promise;
}
