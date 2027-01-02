## 01-basics/web/01-dom

`querySelectorAll` gives a list of elements. Spread it into an array, then read one property of each.
Create each element, and write in its `textContent`, never in `innerHTML`.
Build the `<li>` elements first. One method replaces all the children in one call.
`classList.toggle` takes a second argument: true adds the class, false removes it.
`closest` starts from the element itself and goes up. What does it return when nothing matches?

## 01-basics/web/02-events

To remove a listener, you need the same type and the same function.
Give `resolve` as the listener. An option makes it run only one time.
One method of the event cancels what the browser does by default. `link.href` is the full address.
`event.target` can be a `<b>` inside the button. Go up from there to find the button.
`detail` and `bubbles` go in the second argument of `CustomEvent`.

## 01-basics/web/03-forms

`FormData` reads the whole form, and you can loop over it to get pairs.
`formData.get` gives one value. Another method gives all of them.
`form.elements.namedItem` finds an input by its name. It gives null for an unknown one.
`input.validity` has one property per problem. Look at the one for an empty field first.
An empty message means that there is no error.

## 01-basics/web/04-storage

The storage only accepts strings. Turn the value into JSON first.
`getItem` gives null for a missing key. `JSON.parse` throws if the text is broken.
Take the list of the keys first, with `Object.keys`. If you remove keys during a loop on the index, you skip some.
Look at `event.key` and `event.newValue`. Keep the listener in a variable, so you can remove it.

## 01-basics/web/05-history

`pushState` takes the state first, and the address last. The second argument is an empty string.
Change a copy of the address with `new URL`. Then replace the current page of the history, with the same state.
The event is "popstate". When it arrives, `location` already has the new address.
Give `location.href` as the base of `new URL`. Then compare the origins.

## 01-basics/web/06-mutation-observer

Observe with `childList`. Each mutation has a list `addedNodes`, which also contains texts.
`attributeFilter` chooses the attribute, and `attributeOldValue` keeps the value from before.
Look for the element now. If it is not there, observe the whole document with `subtree`, and look again at each change.

## 01-basics/web/07-custom-elements

`this` is the element. The new value is the third argument.
Keep the result of `setInterval` in `this.timer`, and clear it in the other method.
`customElements.get` tells you if the tag already exists.

## 01-basics/web/08-request-response

The second argument of `Request` has the method, the headers and the body. The body must be a string.
The header has two words. Check the first one, and think of a missing header.
`Response` has a static method that does it all. The status goes in its second argument.
The content-type can have more text after it, like "; charset=utf-8".
Copy the headers, add yours, then create a new Response with the same body and status.

## 01-basics/web/09-fetch

Check `response.ok` before you read the body.
The options of `fetch` are the same as the ones of `Request`. Do not forget the content-type.
`AbortSignal.timeout` gives a signal. When it stops the request, the name of the error is "TimeoutError".
`response.body` is a stream: read it with `for await`, and add the length of each piece.

## 01-basics/web/10-url-pattern

`:id` matches one part of the path, and never a "/". `test` answers true or false.
You can add a regular expression in parentheses after the name of a group. `exec` gives the groups, or null.
`*` matches everything, even "/". It has no name, so its group is "0".
Create a pattern for each route, and stop at the first one that matches.

## 01-basics/web/11-websocket

Create the socket, then wait for one of two events.
Listen to the next message before you send yours. Both are JSON.
The text is in `event.data`. Keep the listener in a variable, so you can remove it.
Listen to "close" before you call `close`. The code is in the event.

## 01-basics/web/12-blob-file

`new File` takes an array of pieces, then the name, then the options.
Look at two properties of the file: its type and its size.
Cut the Blob first, then read the small piece.
Get the bytes of the Blob. A Uint8Array knows how to turn itself into base64.
Use `try` and `finally`. Do not forget `await` before `use`, or the URL is free too soon.

## 01-basics/web/13-encoding

`text.length` counts something else. Turn the text into bytes first.
Two steps: from the text to bytes, then from the bytes to base64.
The same two steps, in the other direction. `fromBase64` is a static method.
Use the same decoder for all the pieces, with `stream: true`. At the end, call `decode` one more time.
One function encodes a part of a URL, even its "/" and "&".

## 01-basics/web/14-web-streams

In `start`, put each item in the queue of the controller, then close it.
You can read a stream with `for await`.
Write a `transform(item, controller)` method. If you do not enqueue the item, it disappears.
Pass the stream through a `TextDecoderStream`. It waits for the end of a character.
A Blob has a method that gives a stream. Pass it through a `CompressionStream`.

## 01-basics/web/15-web-crypto

Create an array of bytes with the right size, and let `crypto` fill it.
`digest` takes bytes, and gives an ArrayBuffer. Put it in a Uint8Array to get hexadecimal.
Use `importKey` with the format "raw". The last two arguments are: can we export it, and what can it do.
Do not compare by hand: `crypto.subtle` has a method that checks a signature.
Create a new `iv` each time, and return it with the data. You need it to decrypt.
Use the same algorithm and the same `iv`, then turn the bytes into a text.

## 01-basics/web/16-messages

One global function does exactly this.
In `onmessage`, the message is in `event.data`. Send the result back on the same port.
Set `onmessage` before you send the message.
Create a BroadcastChannel with this name. To leave, close it.
Open the channel, send, then close it.
