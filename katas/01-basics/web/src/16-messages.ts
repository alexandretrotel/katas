// API: structuredClone · MessageChannel (port1, port2) · port.postMessage · port.onmessage · new BroadcastChannel
// Tabs, iframes and workers do not share memory: they send copies to each other.

// A deep copy. It keeps the Date, Map and Set, which JSON loses.
export function copy<T>(value: T): T {
  throw new Error("TODO");
}

// Answers each message of the port with fn(message).
export function answer(port: MessagePort, fn: (message: unknown) => unknown): void {
  throw new Error("TODO");
}

// Sends a message, and resolves with the next message that comes back.
export function ask(port: MessagePort, message: unknown): Promise<unknown> {
  throw new Error("TODO");
}

// Calls fn with each message sent to the channel `name`, from any tab.
// Returns a function that leaves the channel.
export function subscribe(name: string, fn: (message: unknown) => void): () => void {
  throw new Error("TODO");
}

// Sends one message to all the tabs that listen to the channel `name`, then leaves it.
export function publish(name: string, message: unknown): void {
  throw new Error("TODO");
}
