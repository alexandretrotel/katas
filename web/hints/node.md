## 01-basics/node/01-path

One function of `path` does exactly this.
`path.basename` takes a second argument: an ending to remove.
Start from the folder of the file, then join the new name.
Take the file apart with `path.parse`, then build it again. `path.format` ignores `ext` if you also give `base`.
Look for the function that gives the path from one place to another.
Resolve both paths first. Then ask for the relative path: what does it start with when you are outside?

## 01-basics/node/02-fs

Read the file as text, then parse it. Do not forget the encoding.
Create the parent folder first. Which option of `mkdir` also creates its parents?
One function adds to the end of a file. You must add the line break yourself.
`fs.access` throws when the path does not exist. Turn that into `false`.
`fs.stat` gives many details about a file. One of them is its size.
With `withFileTypes`, each entry can tell you if it is a folder. Then keep only the names, and sort them.
`fs.rm` needs two options: one for a full folder, one to stay quiet if it is missing.

## 01-basics/node/03-url

Parse the URL, then ask `searchParams` for the name.
`searchParams` has another method, for a name that is there several times.
Create a URL, call `searchParams.set` for each entry, then turn the URL into a string.
`new URL` accepts a second argument: the page where the link is.
`URL` has a static method that answers true or false, and never throws.
Do not cut the string by hand: `node:url` has a function that also decodes `%20`.
It is the opposite of the last one. It returns a URL object, and you need a string.

## 01-basics/node/04-buffer

`length` counts characters. `Buffer` has a static method that counts bytes.
Two steps: from text to a Buffer, then from the Buffer to a string in another encoding.
Give the encoding to `Buffer.from`, then read the Buffer as normal text.
If you decode each chunk alone, "é" breaks. Join all of them first.
Create 4 bytes, write the length in BYTES, then join them with the text.
Read the length in the first 4 bytes. It tells you where the text ends.

## 01-basics/node/05-events

`once` from `node:events` gives a promise of an ARRAY of values.
Add the listener, then return a small function that removes the same one.
Count the listeners of "error" before you emit.
Compare with the value you already have. If it is different, save it first, then emit.

## 01-basics/node/06-process-os

A missing variable is `undefined`. An empty one is a real value: `??` or `||`?
Only a path that starts with `~` changes. Join the home folder and the rest.
One value comes from `process`, the two others from `os`.
`process.memoryUsage()` gives bytes. Pick the heap that is used, not the total.
Declare the options with `util.parseArgs`, with a `short` and a `default`. The port arrives as a string.
Read `performance.now()` before and after.

## 01-basics/node/07-util

One function of `util` does this, because the callback comes last and gets (error, value).
`===` compares references. `util` has a function that goes inside.
`util.inspect` stops after a few levels. Which option removes this limit?
`util.format` knows `%s` and `%d`. Pass it all the values.
Look for the function with "VT" in its name: these codes are "VT control characters".

## 01-basics/node/08-timers-abort

The promise version of `setTimeout` takes the value as its second argument.
Give the signal to the timer. When it aborts, the timer throws: catch it.
`AbortSignal` has a static method that creates a signal with a time limit.
Create a controller. The task gets its signal, and you return a function that calls `abort`.
The promise version of `setInterval` never ends by itself: count, then leave the loop.
`Promise.withResolvers()` gives you the promise and the function that resolves it.

## 01-basics/node/09-streams

`Readable` has a static method for this.
Loop on the stream with `for await`, and add the length of each chunk.
In `transform(chunk, encoding, callback)`, pass the result as the second argument of the callback.
Three parts in one `pipeline`: read, change, write. You already have the one in the middle.

## 01-basics/node/10-readline

Never cut the chunks yourself: `readline` waits for the end of a line. Loop on it with `for await`.
Open the file as a stream, and keep a counter that starts at 1.

## 01-basics/node/11-zlib

`gzip` uses a callback. Turn it into a promise with `util.promisify`.
Same idea with the opposite function. The result is a Buffer, and you need text.
Three streams in one `pipeline`: read, compress, write.

## 01-basics/node/12-crypto

Three calls in a chain: create the hash, give it the text, ask for the result in hexadecimal.
One function of `crypto` does exactly this.
Get random bytes, then turn the Buffer into a string with the right encoding.
Same chain as a hash, but the function also takes the secret.
Compute the signature that you expect. Compare the lengths first, then the bytes in constant time.
Use the version with a callback, turned into a promise. The version with "Sync" blocks.

## 01-basics/node/13-http

The request is a stream. Collect all the chunks first, and parse only at the end.
Write the status and the headers together, then end with the JSON text.
Test the method AND the url. Use the two functions you just wrote, and finish with the 404.

## 01-basics/node/14-child-process

`execFile` with `promisify` gives an object with `stdout`. Then remove the spaces around it.
Start it with `spawn`, and wait for the event that gives the code. A code that is not 0 is not an exception.
Write to `stdin` and END it, or the program waits forever. Collect `stdout` at the same time.
`fork` gives you `send` and the event "message". Kill the child after the first answer.

## 01-basics/node/15-worker-threads

Wrap the worker in a promise: "message" resolves it, and "error" rejects it.
`structuredClone` has an option that lists what to transfer.
An Int32 takes 4 bytes. Create the shared memory first, then the array on top of it.
`Atomics.add` returns the OLD value.

## 01-basics/node/16-async-context

`run` sets the value and calls the function. `getStore` reads it, even after an `await`.
Read the current ID, and use "-" if there is none.

## 01-basics/node/17-net

A socket is a stream that you can read and write. Connect it to itself.
`end(message)` sends the text and closes your side. Then read all the chunks until the server closes too.

## 02-intermediate/node/01-retry

The delay doubles each time: think of a power of 2. The first attempt does not double.
A `for` loop with `try` inside: return as soon as it works, and wait in the `catch`.
In the `catch`, look at the attempt number. If it was the last one, throw again.
Check the signal before each attempt, and also give it to the timer.

## 02-intermediate/node/02-concurrency-limit

Share one `items.entries()` between several async loops. The index tells you where to save each result.
Move forward by `size` in a loop, and cut with `slice`.
`Promise.allSettled` never fails. Then sort the results by their `status`.

## 02-intermediate/node/03-ttl-cache

Save the value with the time when it expires. Use `this.now()`, not `Date.now()`.
`Map` already has this method.
Save the PROMISE in the cache before it resolves, and return this same promise.
Add a `catch` to the promise that removes the key. Still return the first promise, so the caller sees the error.

## 02-intermediate/node/04-router

Cut both paths at "/". Different lengths: no match. Then compare each part, and decode the values.
`find` tries each route in order: first the method, then `matchPath`. An empty object is a match too.
Parse `req.url` with a base to get its `pathname`. Then ask the router, and answer 404 if it finds nothing.

## 02-intermediate/node/05-middleware

Write an inner function `run(i)`: it calls middleware `i`, and gives it a `next` that calls `run(i + 1)`.
Put `await next()` inside a `try`.
Return a function. It calls `next` only if the header is exactly right.

## 02-intermediate/node/06-csv-stream

Read line by line. The first line gives the names, and each other line gives one `yield`.
Loop with `for await`. The values are strings: turn them into numbers.
`pipeline` accepts async generators between two streams. The first argument can be `readCsv(...)`.

## 02-intermediate/node/07-graceful-shutdown

Listen to both signals. Keep a variable that remembers that you already stopped.
`server.close()` waits for the current requests. Wait for its "close" event.
Race the "close" event against a timer. If the timer wins, close all the connections.
Put the `try` INSIDE the loop, so an error does not stop the next steps.

## 02-intermediate/node/08-job-queue

In `runJob`: add 1 to `running`, await the handler, then emit. Free the place at the end, whatever happens.
`startJobs` is a `while` with two conditions: a free place, and a waiting job. Do not await in it.
If nothing runs and nothing waits, return now. If not, wait for "idle" once.

## 03-advanced/node/i01-event-loop

Sync code first. Then the nextTick queue, then the promises, and only then the event loop.
After an I/O callback, which phase comes next: the timers or check?
Everything before the first `await` runs right away. What comes after waits in the microtasks.
An ES module already runs inside a microtask: Node finishes this queue before the nextTick queue.

## 03-advanced/node/i02-backpressure

The stream has one property for each of the three answers. All of them start with `writable`.
Look at the result of `write`. When it is false, wait for "drain" once. Start to wait for "finish" when you call `end`.

## 03-advanced/node/i03-buffer-memory

Use ONE `StringDecoder` for all the chunks: it keeps the missing bytes for the next one.
Each Buffer has a property that gives the ArrayBuffer behind it.
`subarray` shares the memory.
Cut first, then copy the small part with `Buffer.from`.

## 03-advanced/node/i04-mini-require

Make a list of the four paths to try, and find the first one that is a file.
Follow the three steps. The `require` that you pass resolves the id from the folder of the file, then calls `load`.
Give the SAME cache to each `load`, and use the resolved path as the key.
Put the module in the cache before you run its code. Return `module.exports`, read at the end.

## 03-advanced/node/i05-dont-block

A variable is a string: turn it into a number, or use 4.
Turn `pbkdf2` into a promise, start all of them, and wait with `Promise.all`.
Add up one part at a time, and `await setImmediate()` between two parts.
