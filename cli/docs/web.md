## querySelectorAll

All the elements that match a CSS selector. `querySelector` gives only the first one, or null.

```ts
document.querySelector("h1"); // one element, or null
[...document.querySelectorAll("nav a")]; // an array of elements
```

## createElement

Creates an element. It is not in the page until you add it.

```ts
const title = document.createElement("h1");
title.className = "big";
document.body.append(title);
```

## textContent

The text of an element. When you write in it, HTML stays a simple text, so it is safe.

```ts
title.textContent = "<b>Hi</b>"; // shows <b>Hi</b>, not a bold text
```

## append and replaceChildren

`append` adds children at the end. `replaceChildren` removes the old ones first.

```ts
list.append(first, second);
list.replaceChildren(other); // only `other` is in the list
list.replaceChildren(); // empty
```

## classList

The classes of an element. `toggle` with a second argument adds or removes.

```ts
box.classList.add("open");
box.classList.remove("open");
box.classList.toggle("open", isOpen); // like an `if`
```

## closest

Goes up from the element, itself included, to the first one that matches. Or null.

```ts
icon.closest("form"); // the form around the icon
```

## dataset

The `data-*` attributes of an element, as strings.

```ts
// <p data-user-id="7">
paragraph.dataset.userId; // "7"
```

## addEventListener

Calls a function for each event of this type. To remove it, give the same function.

```ts
const listener = () => console.log("scroll");
window.addEventListener("scroll", listener);
window.removeEventListener("scroll", listener);
```

## once

An option of `addEventListener`: the listener runs one time, then goes away.

```ts
video.addEventListener("play", start, { once: true });
```

## event.target

The deepest element that received the event. The event then goes up to the parents, so one listener on a parent is enough.

```ts
table.addEventListener("click", (event) => {
  const cell = (event.target as Element).closest("td");
});
```

## event.preventDefault

Cancels what the browser does by default: follow a link, send a form...

```ts
form.addEventListener("submit", (event) => {
  event.preventDefault(); // the page does not load again
});
```

## new CustomEvent

An event of your own, with data in `detail`. With `bubbles`, the parents receive it too.

```ts
const event = new CustomEvent("rated", { detail: { stars: 5 }, bubbles: true });
element.dispatchEvent(event);
```

## new FormData

Reads the fields of a form that have a name. It is a list of pairs.

```ts
const data = new FormData(form);
data.get("size"); // the first value, or null
data.getAll("color"); // all the values
for (const [name, value] of data) console.log(name, value);
```

## form.elements

The fields of a form. `namedItem` finds one by its name, or gives null.

```ts
const input = form.elements.namedItem("size");
if (input instanceof HTMLInputElement) console.log(input.value);
```

## input.validity

What the browser thinks of the value, from `required`, `type`, `min`, `pattern`...

```ts
input.validity.valid; // no problem
input.validity.valueMissing; // required, but empty
input.validity.typeMismatch; // not an email, not a URL
```

## checkValidity

true if the field has no problem.

```ts
if (!input.checkValidity()) console.log(input.validationMessage);
```

## setCustomValidity

Adds an error of your own to a field. An empty string removes it.

```ts
input.setCustomValidity("This name is taken");
input.setCustomValidity(""); // valid again
```

## localStorage

Keeps strings in the browser, even after it closes. Each site has its own.

```ts
localStorage.setItem("lang", "fr");
localStorage.getItem("lang"); // "fr", or null if it is missing
localStorage.removeItem("lang");
Object.keys(localStorage); // all the keys
```

## JSON

Turns a value into a string, and back. `parse` throws on a bad text.

```ts
JSON.stringify({ a: 1 }); // '{"a":1}'
JSON.parse("[1, 2]"); // [1, 2]
```

## The storage event

`window` receives it when ANOTHER tab changes the storage.

```ts
window.addEventListener("storage", (event) => {
  console.log(event.key, event.oldValue, event.newValue);
});
```

## location

The address of the page, in parts.

```ts
// http://localhost/docs?page=2
location.href; // all of it
location.pathname; // "/docs"
location.origin; // "http://localhost"
```

## history.pushState

Adds a page to the history and changes the address, without loading anything.

```ts
history.pushState({ tab: "photos" }, "", "/me/photos");
```

## history.replaceState

The same, but in place of the current page: the Back button does not see it.

```ts
history.replaceState(null, "", "/me");
```

## history.state

The value saved with the current page, or null.

```ts
history.pushState({ tab: "photos" }, "", "/me/photos");
history.state; // { tab: "photos" }
```

## The popstate event

`window` receives it when the user goes back or forward. `pushState` does not send it.

```ts
window.addEventListener("popstate", (event) => {
  console.log(location.pathname, event.state);
});
```

## new URL

Takes a URL apart. The second argument is the base for a relative link.

```ts
const url = new URL("../b", "https://x.dev/docs/a/");
url.href; // "https://x.dev/docs/b"
url.origin; // "https://x.dev"
url.searchParams.set("page", "2");
```

## new MutationObserver

Calls a function when the page changes. The changes arrive together, a bit later.

```ts
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) console.log(mutation.type);
});
```

## observer.observe

Chooses what to watch. `childList` is for the children, `subtree` for everything inside.

```ts
observer.observe(element, { childList: true, subtree: true });
observer.observe(element, { attributeFilter: ["class"], attributeOldValue: true });
```

## observer.disconnect

Stops watching.

```ts
observer.disconnect();
```

## mutation.addedNodes

The nodes that arrived: elements, but also texts. An attribute change has `oldValue`.

```ts
for (const node of mutation.addedNodes) if (node instanceof Element) console.log(node.tagName);
```

## customElements

Connects a tag to a class. The name needs a dash, and you can define it only once.

```ts
class MyTitle extends HTMLElement {}
customElements.define("my-title", MyTitle);
customElements.get("my-title"); // MyTitle
customElements.get("my-other"); // undefined
```

## connectedCallback

The browser calls it when the element enters the page, and `disconnectedCallback` when it leaves. Start and stop things there.

```ts
class MyPlayer extends HTMLElement {
  connectedCallback() {
    window.addEventListener("resize", this);
  }
  disconnectedCallback() {
    window.removeEventListener("resize", this);
  }
  handleEvent() {}
}
```

## attributeChangedCallback

The browser calls it for each attribute in `observedAttributes`, first value included.

```ts
class MyPrice extends HTMLElement {
  static observedAttributes = ["amount"];
  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
    console.log(name, oldValue, newValue);
  }
}
```

## setInterval

Calls a function again and again, until `clearInterval`.

```ts
const timer = setInterval(() => console.log("tick"), 500);
clearInterval(timer);
```

## new Request

A request that is not sent yet. `fetch` accepts it.

```ts
const request = new Request("https://x.dev/notes", {
  method: "PUT",
  headers: { "content-type": "text/plain" },
  body: "hello",
});
```

## new Response

A response, made by hand. Its first argument can be a text, a Blob or a stream.

```ts
new Response("Not here", { status: 404, headers: { "x-page": "1" } });
```

## Response.json

A response with JSON and the right content-type.

```ts
Response.json({ ok: true });
Response.json({ error: "no" }, { status: 400 });
```

## Headers

A list of headers. The names have no upper or lower case.

```ts
const headers = new Headers({ accept: "text/html" });
headers.get("Accept"); // "text/html", or null if it is missing
headers.set("x-id", "1");
new Headers(headers); // a copy
```

## Reading a response

You can read the body only once. Each method returns a promise.

```ts
await response.text();
await response.json();
await response.blob();
```

## fetch

Sends a request. The promise rejects if there is no network, but not on a 404 or a 500.

```ts
const response = await fetch("https://x.dev/notes/1", { method: "DELETE" });
```

## response.ok

true for a status from 200 to 299.

```ts
if (!response.ok) console.log(response.status); // 404, 500...
```

## AbortSignal.timeout

A signal that stops the work after some milliseconds, with a "TimeoutError".

```ts
await fetch(url, { signal: AbortSignal.timeout(3000) });
```

## response.body

The body as a stream of bytes, to read it while it arrives. It can be null.

```ts
for await (const chunk of response.body ?? []) console.log(chunk.length);
```

## new URLPattern

Describes a family of URLs. The parts that you do not give accept anything.

```ts
const pattern = new URLPattern({ pathname: "/shop/:product" });
```

## pattern.test

Does the URL match?

```ts
pattern.test("https://x.dev/shop/shoes"); // true
pattern.test("https://x.dev/shop"); // false
```

## pattern.exec

The details of the match, or null.

```ts
pattern.exec("https://x.dev/shop/shoes")?.pathname.groups; // { product: "shoes" }
```

## Groups in a pattern

`:name` is one part of the path. Add a regular expression to be more strict. `*` is everything, in the group "0".

```ts
new URLPattern({ pathname: "/orders/:id(\\d+)" }); // only digits
new URLPattern({ pathname: "/docs/*" }).exec("https://x.dev/docs/a/b")?.pathname.groups[0]; // "a/b"
```

## new WebSocket

Opens a connection that stays open. It is not ready right away: wait for "open".

```ts
const socket = new WebSocket("wss://x.dev/chat");
socket.addEventListener("open", () => console.log("ready"));
socket.addEventListener("error", () => console.log("failed"));
```

## socket.send

Sends a text or bytes, when the socket is open.

```ts
socket.send("hello");
```

## The message event

Each message from the server. The content is in `event.data`.

```ts
socket.addEventListener("message", (event) => console.log(event.data));
```

## socket.close

Starts to close. The "close" event arrives when it is finished, with a code. 1000 is a normal end.

```ts
socket.addEventListener("close", (event) => console.log(event.code));
socket.close(1000);
```

## new Blob

Data that does not change, with a type. The first argument is an array of pieces.

```ts
const blob = new Blob(["a", "b"], { type: "text/plain" });
blob.size; // 2
blob.type; // "text/plain"
```

## new File

A Blob with a name.

```ts
const file = new File(["# Hi"], "readme.md", { type: "text/markdown" });
file.name; // "readme.md"
```

## blob.slice

A part of the Blob, by bytes. It reads nothing yet.

```ts
blob.slice(0, 100); // the first 100 bytes
```

## Reading a blob

Each method returns a promise, except `stream`.

```ts
await blob.text();
await blob.bytes(); // a Uint8Array
blob.stream(); // a ReadableStream
```

## bytes.toBase64

Bytes to base64, and back.

```ts
Uint8Array.of(1, 2, 3).toBase64(); // "AQID"
Uint8Array.fromBase64("AQID"); // the bytes 1, 2, 3
```

## bytes.toHex

Bytes to hexadecimal.

```ts
Uint8Array.of(10, 255).toHex(); // "0aff"
```

## URL.createObjectURL

A temporary URL for a Blob, for an `<img>` or a download. Free it after, or the Blob stays in memory.

```ts
const url = URL.createObjectURL(blob); // "blob:..."
URL.revokeObjectURL(url);
```

## TextEncoder

Text to bytes, in UTF-8.

```ts
new TextEncoder().encode("ñ"); // 2 bytes: 195, 177
```

## TextDecoder

Bytes to text. With `stream: true`, it keeps an incomplete character for the next call.

```ts
const decoder = new TextDecoder();
decoder.decode(firstPiece, { stream: true });
decoder.decode(); // the end
```

## encodeURIComponent

Makes a text safe inside a URL.

```ts
encodeURIComponent("50% / day"); // "50%25%20%2F%20day"
```

## new ReadableStream

A stream that you fill. `start` runs right away.

```ts
new ReadableStream({
  start(controller) {
    controller.enqueue("hello"); // adds an item
    controller.close(); // the end
  },
});
```

## Reading a stream

`for await` gives each item. You can read a stream only once.

```ts
for await (const item of stream) console.log(item);
```

## new TransformStream

Changes each item that goes through. Enqueue zero, one or many items.

```ts
new TransformStream({
  transform(item, controller) {
    controller.enqueue(item * 2);
  },
});
```

## stream.pipeThrough

Sends a stream through a TransformStream, and returns the result.

```ts
const doubled = numbers.pipeThrough(double);
```

## TextDecoderStream

A stream of bytes becomes a stream of text.

```ts
response.body?.pipeThrough(new TextDecoderStream());
```

## CompressionStream

Compresses bytes. `DecompressionStream` does the opposite.

```ts
file.stream().pipeThrough(new CompressionStream("deflate"));
```

## crypto.getRandomValues

Fills an array with random bytes that nobody can guess, and returns it.

```ts
crypto.getRandomValues(new Uint8Array(4)); // 4 random bytes
```

## crypto.subtle.digest

The hash of some bytes.

```ts
const hash = await crypto.subtle.digest("SHA-512", bytes); // an ArrayBuffer
new Uint8Array(hash); // to read its bytes
```

## crypto.subtle.importKey

Turns bytes into a key. The last arguments are: can we export it, and what can it do.

```ts
await crypto.subtle.importKey("raw", bytes, "AES-GCM", false, ["decrypt"]);
// For HMAC, the algorithm is { name: "HMAC", hash: "SHA-512" }
```

## crypto.subtle.verify

`sign` makes a signature with a key. `verify` checks it.

```ts
const signature = await crypto.subtle.sign("HMAC", key, bytes);
await crypto.subtle.verify("HMAC", key, signature, bytes); // true
```

## crypto.subtle.encrypt

AES-GCM hides the data, and sees if somebody changes it. `decrypt` takes the same arguments. Never use the same `iv` twice with a key.

```ts
const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes);
await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data); // an ArrayBuffer
```

## structuredClone

A deep copy, with Date, Map and Set. It throws on a function.

```ts
const copy = structuredClone({ at: new Date(), ids: new Set([1]) });
```

## new MessageChannel

Two ports connected to each other. You can give one to an iframe or a worker.

```ts
const { port1, port2 } = new MessageChannel();
port2.onmessage = (event) => console.log(event.data);
port1.postMessage("hi"); // port2 receives a copy
```

## new BroadcastChannel

Sends messages to all the tabs of the site that use the same name, but not to itself.

```ts
const channel = new BroadcastChannel("cart");
channel.onmessage = (event) => console.log(event.data);
channel.postMessage("changed");
channel.close();
```
