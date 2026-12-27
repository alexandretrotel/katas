## path.extname

The extension of a path, with its dot. Only the last one counts.

```ts
path.extname("archive.tar.gz"); // ".gz"
```

## path.basename

The last part of a path. A second argument removes that ending.

```ts
path.basename("/docs/cv.pdf"); // "cv.pdf"
path.basename("/docs/cv.pdf", ".pdf"); // "cv"
```

## path.dirname

The folder that contains the path.

```ts
path.dirname("/docs/cv.pdf"); // "/docs"
```

## path.join

Glues parts together and cleans the result. It never makes a path absolute.

```ts
path.join("src", "..", "test", "a.ts"); // "test/a.ts"
```

## path.resolve

Always gives an absolute path. It starts from the right, and stops at the first absolute part.

```ts
path.resolve("/app", "logs"); // "/app/logs"
path.resolve("/app", "/etc"); // "/etc"
```

## path.relative

How to go from one path to the other.

```ts
path.relative("/app/src", "/app/test"); // "../test"
```

## path.parse

Cuts a path into its parts.

```ts
path.parse("/docs/cv.pdf");
// { root: "/", dir: "/docs", base: "cv.pdf", ext: ".pdf", name: "cv" }
```

## path.format

The opposite of `parse`. `base` wins over `name` and `ext`, so leave it out when you change them.

```ts
path.format({ dir: "/docs", name: "cv", ext: ".md" }); // "/docs/cv.md"
```

## path.sep

The separator of the system: `/`, or `\` on Windows.

## fs.readFile

Reads a whole file. Without an encoding, you get a Buffer.

```ts
const text = await readFile("notes.txt", "utf8");
```

## fs.writeFile

Creates the file, or replaces all its content.

```ts
await writeFile("notes.txt", "hello");
```

## fs.appendFile

Adds to the end of a file, and creates it if needed.

```ts
await appendFile("app.log", "started\n");
```

## fs.mkdir

Creates a folder. With `recursive`, it creates the parents too, and does not fail if it exists.

```ts
await mkdir("a/b/c", { recursive: true });
```

## fs.readdir

The names in a folder. `withFileTypes` also tells you what each one is.

```ts
const entries = await readdir("src", { withFileTypes: true });
entries[0].name;
entries[0].isDirectory();
```

## fs.stat

Information about a path: size, dates, type. It throws if the path does not exist.

```ts
const info = await stat("photo.jpg");
info.size; // bytes
info.isFile();
```

## fs.access

Resolves if you can reach the path, throws if not.

```ts
await access("config.json");
```

## fs.rm

Deletes. `recursive` is for folders, and `force` ignores a missing path.

```ts
await rm("tmp", { recursive: true, force: true });
```

## error.code

System errors have a code. Check it, and throw the others again.

```ts
if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
throw error;
```

## new URL

Parses a URL. The second argument is the base of a relative one. It throws on a wrong URL.

```ts
const url = new URL("/docs?page=2", "https://site.org");
url.pathname; // "/docs"
url.hostname; // "site.org"
```

## URL.canParse

Tells you if `new URL` would work, without a try / catch.

```ts
URL.canParse("not a url"); // false
```

## url.searchParams

The query string, already decoded. Changing it changes the URL.

```ts
url.searchParams.get("page"); // "2" or null
url.searchParams.getAll("tag"); // ["a", "b"]
url.searchParams.set("page", "3");
```

## fileURLToPath

From a `file://` URL to a normal path. Use it with `import.meta.url`.

```ts
fileURLToPath("file:///tmp/my%20file"); // "/tmp/my file"
```

## pathToFileURL

The opposite: from a path to a URL object, with the special characters encoded.

```ts
pathToFileURL("/tmp/my file").href; // "file:///tmp/my%20file"
```

## Buffer.from

Bytes from a string, an array or another buffer. The second argument says how to read the string.

```ts
Buffer.from("hi"); // <Buffer 68 69>
Buffer.from("aGk=", "base64");
Buffer.from([0x68, 0x69]);
```

## Buffer.alloc

A new buffer full of zeros.

```ts
Buffer.alloc(4); // <Buffer 00 00 00 00>
```

## Buffer.concat

Joins several buffers into a new one.

```ts
Buffer.concat([header, body]);
```

## Buffer.byteLength

The size of a string in bytes. `length` counts something else: UTF-16 units.

```ts
Buffer.byteLength("€"); // 3
"€".length; // 1
```

## buffer.toString

From bytes to text: `utf8` by default, or `hex`, `base64`, `base64url`.

```ts
Buffer.from("hi").toString("hex"); // "6869"
```

## buffer.subarray

A window on the SAME memory: nothing is copied.

```ts
const part = buffer.subarray(0, 2);
part[0] = 1; // buffer[0] changes too
```

## buffer.writeUInt32BE

Writes a number on 4 bytes, the biggest byte first. `readUInt32BE` reads it back.

```ts
const size = Buffer.alloc(4);
size.writeUInt32BE(258); // 00 00 01 02
size.readUInt32BE(0); // 258
```

## EventEmitter

An object that sends events to its listeners. `emit` calls them right away, in order.

```ts
const bus = new EventEmitter();
bus.on("order", (id) => console.log(id));
bus.emit("order", 42);
```

## emitter.off

Removes a listener. You must give the same function as in `on`.

```ts
bus.on("order", log);
bus.off("order", log);
```

## emitter.once

A listener that runs one time, then removes itself.

```ts
bus.once("ready", start);
```

## emitter.listenerCount

How many listeners wait for this event.

```ts
bus.listenerCount("order"); // 1
```

## events.once

The promise version: waits for the next event, and gives its arguments in an array. It rejects on `"error"`.

```ts
import { once } from "node:events";
const [id] = await once(bus, "order");
```

## The error event

An `"error"` event with no listener throws, and can stop the process.

```ts
bus.on("error", (error) => console.error(error.message));
```

## process.env

The environment variables. Each value is a string, or `undefined`.

```ts
const level = process.env.LOG_LEVEL ?? "info";
```

## process.cwd

The folder where the process was started, not the folder of the file.

```ts
process.cwd(); // "/home/ann/project"
```

## process.memoryUsage

The memory used, in bytes.

```ts
process.memoryUsage().heapUsed / 1024 / 1024; // MB
```

## os.homedir

The home folder of the user. `os.tmpdir()` gives the folder for temporary files.

```ts
os.homedir(); // "/home/ann"
os.tmpdir(); // "/tmp"
```

## os.availableParallelism

How many things can really run at the same time. Good for the size of a pool.

```ts
os.availableParallelism(); // 8
```

## util.parseArgs

Reads command line options.

```ts
const { values, positionals } = parseArgs({
  args: ["--watch", "--out", "dist", "main.ts"],
  options: { watch: { type: "boolean" }, out: { type: "string", short: "o" } },
  allowPositionals: true,
});
```

## performance.now

A precise clock in milliseconds that never goes back. Use it to measure, not for dates.

```ts
const start = performance.now();
const ms = performance.now() - start;
```

## util.promisify

Turns a function with an `(error, result)` callback into one that returns a promise.

```ts
const lookup = promisify(dns.lookup);
await lookup("site.org");
```

## util.inspect

The text that `console.log` shows. `depth: null` shows every level.

```ts
inspect({ a: { b: {} } }, { depth: null, colors: false });
```

## util.format

Fills a text, like `console.log`: `%s` string, `%d` number, `%o` object.

```ts
format("%s has %d items", "cart", 3); // "cart has 3 items"
```

## util.isDeepStrictEqual

Compares the content of two values, at every level.

```ts
isDeepStrictEqual({ a: [1] }, { a: [1] }); // true
```

## util.stripVTControlCharacters

Removes the color codes of the terminal.

```ts
stripVTControlCharacters("\u001b[31mred\u001b[0m"); // "red"
```

## timers/promises

`setTimeout` as a promise. The second argument is the value it gives, and a signal can stop it.

```ts
import { setTimeout as sleep } from "node:timers/promises";
await sleep(100);
await sleep(100, "value", { signal });
```

## setInterval (promises)

A loop that ticks. Leave it with `break` or `return`.

```ts
for await (const _ of setInterval(1000)) {
  if (isOver()) break;
}
```

## setImmediate (promises)

Lets the event loop work, then continues. Call it between two parts of a long job.

```ts
import { setImmediate } from "node:timers/promises";
await setImmediate();
```

## AbortController

One side calls `abort`, the other receives the `signal`.

```ts
const controller = new AbortController();
fetch(url, { signal: controller.signal });
controller.abort(new Error("Too late"));
```

## AbortSignal.timeout

A signal that aborts alone after some milliseconds, with a `TimeoutError`.

```ts
await fetch(url, { signal: AbortSignal.timeout(5000) });
```

## signal.throwIfAborted

Throws the reason if the signal is already aborted, does nothing if not.

```ts
signal?.throwIfAborted();
```

## Promise.withResolvers

A promise, with its `resolve` and `reject` outside. Useful with events and callbacks.

```ts
const { promise, resolve, reject } = Promise.withResolvers<string>();
button.onclick = () => resolve("clicked");
```

## Promise.all

Waits for all of them, in the same order. It rejects at the first error.

```ts
const [user, posts] = await Promise.all([getUser(), getPosts()]);
```

## Promise.allSettled

Waits for all of them, and never rejects: each result says what happened.

```ts
const results = await Promise.allSettled(jobs);
// { status: "fulfilled", value } or { status: "rejected", reason }
```

## Promise.race

Settles like the first promise that settles. The others continue to run.

```ts
await Promise.race([work(), sleep(1000)]);
```

## promise.then and catch

`catch` runs only on an error. Both return a new promise.

```ts
job().then(save).catch(report);
```

## Readable.from

A stream from an array, or from any iterable.

```ts
Readable.from(["a", "b", "c"]);
```

## Transform

A stream that receives chunks and gives others. `flush` runs at the end.

```ts
new Transform({
  transform(chunk, encoding, done) {
    this.push(chunk);
    done();
  },
  flush(done) {
    done();
  },
});
```

## pipeline

Connects streams, waits for the end, and closes everything if one fails. An async generator works as a step.

```ts
import { pipeline } from "node:stream/promises";
await pipeline(source, transform, destination);
```

## fs.createReadStream

Reads a file piece by piece: the memory stays small.

```ts
createReadStream("big.log", { encoding: "utf8" });
```

## fs.createWriteStream

Writes a file piece by piece. `flags: "a"` adds to the end.

```ts
createWriteStream("copy.log");
```

## for await

Reads a stream, or any async iterable, one value at a time.

```ts
for await (const chunk of stream) {
  size += chunk.length;
}
```

## async function*

An async generator: each `yield` gives one value to the `for await` that reads it.

```ts
async function* pages() {
  yield await getPage(1);
  yield await getPage(2);
}
```

## readline.createInterface

Cuts an input into lines. `crlfDelay: Infinity` treats `\r\n` as one line end.

```ts
const lines = readline.createInterface({ input: createReadStream(file), crlfDelay: Infinity });
for await (const line of lines) console.log(line);
```

## zlib.gzip

Compresses in memory. It uses a callback, so wrap it with `promisify`. `gunzip` does the opposite.

```ts
const compress = promisify(gzip);
const small = await compress("a long text");
```

## zlib.createGzip

The stream version, for big files. Put it in the middle of a `pipeline`.

```ts
await pipeline(input, createGzip(), output);
```

## crypto.createHash

A fingerprint of some data: the same input always gives the same result.

```ts
createHash("sha256").update("hello").digest("hex");
```

## crypto.createHmac

A hash with a secret key: it proves who made the message.

```ts
createHmac("sha256", secret).update(body).digest("hex");
```

## crypto.randomBytes

Random bytes that nobody can guess. Never use `Math.random` for a secret.

```ts
randomBytes(16).toString("base64url");
```

## crypto.randomUUID

A random unique ID.

```ts
randomUUID(); // "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed"
```

## crypto.timingSafeEqual

Compares two buffers in constant time. It throws if they do not have the same length.

```ts
a.length === b.length && timingSafeEqual(a, b);
```

## crypto.scrypt

A slow hash, made for passwords. It needs a random salt, that you store with the result.

```ts
const derive = promisify(scrypt);
const key = (await derive(password, salt, 64)) as Buffer;
```

## crypto.pbkdf2

A slow password hash. The async version works in the thread pool, so the event loop stays free.

```ts
const derive = promisify(pbkdf2);
await derive(password, salt, 100_000, 32, "sha256");
```

## http.createServer

Calls your function for each request. `listen(0)` picks a free port.

```ts
const server = http.createServer((req, res) => res.end("hello"));
server.listen(0);
```

## req.method and req.url

The method in capital letters, and the path with its query: not a full URL.

```ts
req.method; // "GET"
req.url; // "/users?page=2"
```

## Reading a body

A request is a stream: join its chunks before you parse them.

```ts
const chunks: Buffer[] = [];
for await (const chunk of req) chunks.push(chunk);
const body = Buffer.concat(chunks).toString();
```

## res.writeHead

The status and the headers. Call it before you write the body.

```ts
res.writeHead(201, { "content-type": "application/json" });
```

## res.end

Sends the last part, and finishes the answer. Without it, the client waits forever.

```ts
res.end(JSON.stringify({ ok: true }));
```

## execFile

Runs a program and gives all its output at the end. There is no shell, so no injection.

```ts
const run = promisify(execFile);
const { stdout } = await run("git", ["status"]);
```

## spawn

Runs a program and gives streams. `"close"` comes when it has stopped and its output is finished.

```ts
const child = spawn("sort");
child.stdin.end("b\na\n");
child.stdout.on("data", (chunk) => {});
child.on("close", (code) => {});
```

## fork

Starts another Node.js file, with a channel to exchange messages.

```ts
const child = fork("worker.js");
child.send({ job: 1 });
child.on("message", (answer) => child.kill());
```

## new Worker

Runs a file in another thread. `workerData` is copied to it.

```ts
const worker = new Worker(file, { workerData: { size: 10 } });
worker.on("message", (result) => {});
worker.on("error", (error) => {});
```

## structuredClone

A deep copy. With `transfer`, the memory moves: the first owner loses it.

```ts
const moved = structuredClone(buffer, { transfer: [buffer] });
buffer.byteLength; // 0
```

## SharedArrayBuffer

Memory that several threads see at the same time.

```ts
const shared = new SharedArrayBuffer(4);
const numbers = new Int32Array(shared);
```

## Atomics

Safe operations on shared memory: no other thread can come in the middle.

```ts
Atomics.add(numbers, 0, 1);
Atomics.load(numbers, 0);
```

## AsyncLocalStorage

A value that follows the async calls. `run` sets it for everything inside, `getStore` reads it anywhere below.

```ts
const storage = new AsyncLocalStorage<{ user: string }>();
storage.run({ user: "ann" }, async () => {
  storage.getStore()?.user; // "ann"
});
```

## net.createServer

A raw TCP server. You get a socket for each connection: it is a stream you can read and write.

```ts
const server = net.createServer((socket) => socket.write("welcome\n"));
```

## net.connect

Opens a TCP connection.

```ts
const socket = net.connect(port, "127.0.0.1");
```

## socket.pipe

Sends everything it reads to another stream.

```ts
socket.pipe(process.stdout);
```

## socket.end

Says "I have nothing more to send". You can still receive.

```ts
socket.end("bye\n");
```

## TCP has no messages

A chunk can hold half a message, or three. Keep the rest in a buffer until you see the separator.

```ts
rest += chunk;
const lines = rest.split("\n");
rest = lines.pop() ?? "";
```

## Retry loop

`try` inside a loop: return on success, wait and go on after an error. Remember the last error.

```ts
for (let attempt = 0; attempt < 3; attempt++) {
  try {
    return await call();
  } catch (error) {
    last = error;
  }
}
```

## Exponential backoff

Wait longer after each failure, to give the server time to recover.

```ts
const delay = 100 * 2 ** attempt; // 100, 200, 400...
```

## array.entries

An iterator of `[index, value]`. Several loops can share it: each value goes to only one of them.

```ts
const items = ["a", "b"].entries();
for (const [i, item] of items) console.log(i, item);
```

## Array.from({ length })

Builds an array of a given size.

```ts
Array.from({ length: 3 }, (_, i) => i * 10); // [0, 10, 20]
```

## Map

Keys of any type, in the order of insertion.

```ts
const map = new Map([["a", 1]]);
map.get("b"); // undefined
map.set("b", 2);
map.delete("a");
```

## Date.now

The current time in milliseconds since 1970.

```ts
const expiresAt = Date.now() + 60_000;
```

## Sharing a promise

Store the promise, not its result: two calls at the same time then do the work only once.

```ts
const pending = load(id);
cache.set(id, pending);
pending.catch(() => cache.delete(id));
```

## string.split

Cuts a string. A leading separator gives an empty first part.

```ts
"/users/42".split("/"); // ["", "users", "42"]
```

## string.startsWith

Tests the beginning of a string.

```ts
":id".startsWith(":"); // true
```

## decodeURIComponent

Decodes one part of a URL. Cut the path first, then decode each part.

```ts
decodeURIComponent("caf%C3%A9"); // "café"
```

## Middleware

A function `(ctx, next)`. The code after `await next()` runs on the way back, in the opposite order.

```ts
async function timer(ctx, next) {
  const start = Date.now();
  await next();
  ctx.ms = Date.now() - start;
}
```

## process.on(signal)

`SIGTERM` asks a process to stop, `SIGINT` is Ctrl+C. With a listener, Node.js no longer stops alone.

```ts
process.on("SIGTERM", () => stop());
```

## server.close

Refuses new connections, and calls back when the current requests are finished.

```ts
server.close(() => console.log("closed"));
```

## server.closeAllConnections

Cuts every connection now, even the ones that still work.

## array.push and shift

Together they make a queue: add at the end, take from the start.

```ts
queue.push(job);
const next = queue.shift(); // undefined when empty
```

## Event loop order

The sync code runs first, to the end. Then the `nextTick` queue, then the microtasks (promises). Only after that, the loop goes to its next phase.

## Event loop phases

Timers (`setTimeout`), poll (I/O callbacks), check (`setImmediate`), then again. After an I/O callback, check comes before the timers.

## await and microtasks

`await` cuts the function in two: the rest becomes a microtask, even if the value is ready.

```ts
await null; // the caller continues first
```

## CommonJS or ES module

A CommonJS file runs as normal sync code. An ES module already runs inside a microtask, so the microtask queue empties before `nextTick`.

## writable.write

Gives `false` when the internal buffer is full: stop, and wait for `"drain"`.

```ts
if (!stream.write(chunk)) await once(stream, "drain");
```

## The drain event

The buffer is empty again: you can write.

```ts
await once(stream, "drain");
```

## writable.end

No more data. `"finish"` comes when everything is written.

```ts
stream.end();
await once(stream, "finish");
```

## writable.writableLength

How many bytes wait in the buffer. Compare it with `writableHighWaterMark`, the limit.

```ts
stream.writableLength; // 16384
stream.writableHighWaterMark; // 65536
stream.writableNeedDrain; // true after a write that gave false
```

## StringDecoder

Decodes chunks of text safely: it keeps a character cut in two until the rest arrives.

```ts
const decoder = new StringDecoder("utf8");
text += decoder.write(chunk);
text += decoder.end();
```

## buffer.buffer

The memory behind a buffer. Small buffers often share the same block, called the pool.

```ts
const { buffer, byteOffset, byteLength } = small;
```

## Copy or view

`Buffer.from(buffer)` copies the bytes. `subarray` only looks at them, and keeps the whole block in memory.

```ts
const copy = Buffer.from(big.subarray(0, 10));
```

## fs.statSync

The sync version of `stat`. With `throwIfNoEntry: false`, you get `undefined` for a missing path.

```ts
fs.statSync("nope", { throwIfNoEntry: false })?.isFile();
```

## fs.readFileSync

Reads a file and blocks until it is done. `require` works like this.

```ts
fs.readFileSync("data.json", "utf8");
```

## JSON.parse

From a JSON text to a value. It throws on a wrong text.

```ts
JSON.parse('{"a":1}'); // { a: 1 }
```

## new Function

Builds a function from a text: first the names of the parameters, then the body.

```ts
const add = new Function("a", "b", "return a + b");
add(1, 2); // 3
```

## Module cache

Save the module before you run it. If two files require each other, the second one gets the unfinished exports, not an endless loop.
