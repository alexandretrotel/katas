// API: structuredClone · MessageChannel (port1, port2) · port.postMessage · port.onmessage · new BroadcastChannel
// Tabs, iframes and workers do not share memory: they send copies to each other.

// A deep copy. It keeps the Date, Map and Set, which JSON loses.
export function copy<T>(value: T): T {
  return structuredClone(value);
}

// Answers each message of the port with fn(message).
export function answer(port: MessagePort, fn: (message: unknown) => unknown): void {
  port.onmessage = (event) => port.postMessage(fn(event.data));
}

// Sends a message, and resolves with the next message that comes back.
export function ask(port: MessagePort, message: unknown): Promise<unknown> {
  return new Promise((resolve) => {
    port.onmessage = (event) => resolve(event.data);
    port.postMessage(message);
  });
}

// Calls fn with each message sent to the channel `name`, from any tab.
// Returns a function that leaves the channel.
export function subscribe(name: string, fn: (message: unknown) => void): () => void {
  const channel = new BroadcastChannel(name);
  channel.onmessage = (event) => fn(event.data);
  return () => channel.close();
}

// Sends one message to all the tabs that listen to the channel `name`, then leaves it.
export function publish(name: string, message: unknown): void {
  const channel = new BroadcastChannel(name);
  channel.postMessage(message);
  channel.close();
}
