## 01-basics/rust/s01_strings

One method of `str` does this, even for letters with an accent.
Which method cuts at the spaces and ignores the empty parts? Then count.
Walk the characters from the end, and collect them into a String.
One method cuts at the FIRST separator, and already returns an Option of a pair.
Removing a prefix gives an Option. What do you return when the prefix is not there?
`len` counts bytes. For the characters, you must walk through them.

## 01-basics/rust/s02_option

Give a default to the Option.
First step: is there a text? Second step: is it a number? `and_then` joins two steps that can fail.
`Option` has a `filter`, like an iterator.
Go from `&Option<String>` to `Option<&str>` first, then give the default.
One method of `Option` does both things at the same time.
Turn the `None` into an error, and build its text with `format!`.

## 01-basics/rust/s03_result

Parse, then change only the error.
`collect` can build a `Result<Vec<_>, _>`: it stops at the first error.
Turn each Result into an Option, and keep only the values. One iterator method does it.
Put the error in the right case of the enum.
First `?`: the key can be missing. Second `?`: the parsing. Your `From` does the conversion.

## 01-basics/rust/s04_vec

Sort from the biggest: compare `b` with `a`. Then cut the list.
Sort by a key: the length.
`retain` keeps what passes the test.
`dedup` only sees neighbors, so prepare the list first.
Look at the items two by two, with slices that overlap.
Same idea, but the slices do not overlap. Turn each one into a Vec.
A binary search returns a Result, and here you only need to know if it worked.
`drain` takes a range out of the Vec.

## 01-basics/rust/s05_iterators

Three steps: keep, change, add up.
Add the index to each item. It starts at 0.
Walk both lists together, multiply each pair, then add up.
One method makes two collections with a single test.
Look for the method that returns an index, not an item.
Each line gives several words: which method flattens them?
Take the items as long as the test is true.
Compare by a key: the length. The items are references, so copy the one you find.

## 01-basics/rust/s06_maps

For each word, take its entry, start at 0, and add 1 through the reference.
Same idea, but the default value is an empty Vec, and you push into it.
`get` gives an Option of a reference. Copy it, then give a default.
Make two sets, take what is in both, then sort: a set has no order.
A `BTreeMap` is sorted: ask for a range with `..=`.

## 01-basics/rust/s07_traits

Write the three numbers with `write!`. The format is in the comment.
Black is the color with no light at all.
The same level, three times.
Remove the "#", check the length, then read two characters at a time in base 16. `get(0..2)` never panics.
At 0, stop with `None`. If not, keep the value, remove 1, and return what you kept.

## 01-basics/rust/s08_ownership

A `&mut String` can grow: push one character.
Compare the lengths. If they are equal, return `a`.
Take the value out of the `&mut`, and leave the default one.
Same family, but this time you choose what goes in its place.
The same module has a function for two `&mut`.
Test if there is a space. Only one of the two answers needs to allocate.

## 01-basics/rust/s09_smart_pointers

Match on the two cases. A node is its value, plus the sum of the rest.
Build it from the inside: a Vec, in a RefCell, in an Rc.
Borrow the content as mutable, for one push.
Clone the pointer, not the data.
`Rc` keeps this counter for you.
A strong pointer can give a weak one.
A weak link must be upgraded first, and it can fail. Then clone the String itself.

## 01-basics/rust/s10_path_fs

The extension is an `OsStr`, so ask for a `&str`: a second Option.
Same idea, with the name without its extension.
`Path` has a method that builds a new path with another extension.
`parent` is an Option. Create the folders first, then write.
Match on the Result. One kind of error becomes an empty text, and the others go back to the caller.
The metadata of the file has its length.
Each entry is a Result. Collect the paths with `?`, then sort them.

## 01-basics/rust/s11_io

Create an empty String, and let the reader fill it.
`read_line` keeps the line break: remove it from the end.
Put the input in a `BufReader` to get its lines. Each line is a Result.
`writeln!` in a loop, with `?`. The flush comes after the loop.

## 01-basics/rust/s12_process_time

Reading a variable gives a Result. Give the default if it fails.
`output` waits and gives bytes. Turn them into text, then trim it.
You do not need the text here: `status` is enough, and its code is already an Option.
Turn everything into seconds.
Take an `Instant`, call the function, then ask how much time went by.

## 01-basics/rust/s13_matching

Match on a slice of words: `["GET", key]` gives you the key directly.
Which commands write? `matches!` takes a value and a pattern.
Two patterns in one arm must give the same name to their variable.
Use ranges with `..=`, and `_` for the rest.
`let ... else` takes the value out, or returns early.

## 01-basics/rust/s14_queues

Add at one end. While there are too many lines, remove at the other end.
Take the first one out, put a copy at the back, and return it.
A `BinaryHeap` compares tuples by their first value. Take the tasks out one by one.
`pop` gives an `Option<Reverse<u64>>`: take the number out of it.

## 01-basics/rust/c01_threads

Collect all the handles into a Vec FIRST. Then join them in a second loop.
Cut the slice in two with `split_at`, and start the threads inside `thread::scope`.
`join` returns a Result: it is an error when the thread panicked.

## 01-basics/rust/c02_channels

Clone the sender for each thread, then drop the first one. Collect, and sort.
Move the sender into the thread, and return the receiver without waiting.
`try_iter` gives what is there, and stops when it is empty.
Match on three cases: a value, a timeout, a closed channel.

## 01-basics/rust/c03_shared_state

Put the counter in an `Arc<Mutex<_>>`, and give one clone of the Arc to each thread. Join all of them before you read it.
`set` needs the write lock, `get` the read lock. Return a copy of the value.

## 01-basics/rust/c04_atomics

One atomic method adds 1 and returns the value before.
`swap` returns the old value: what is it on the first call?
Build the map in the `LazyLock`, where the `todo!()` is. Then read it, and copy the result.
`get_or_init` does everything, and gives a reference to the String.

## 01-basics/rust/c05_condvar

To open: change the value under the lock, THEN notify everyone. To wait: `wait_while` the gate is closed.
The version with a timeout returns a pair. The guard tells you if the gate is open.

## 01-basics/rust/c06_mini_runtime

Two cases. When it is not ready, wake BEFORE you return `Pending`, or nobody will poll again.
The struct holds a thread, and a thread has a method to wake it up.
Follow the three steps. You also need a `Context`, made from the waker. Call `as_mut()` on the pinned future for each poll.

## 01-basics/rust/t01_tasks

Await the first one before you create the second one.
`tokio::join!` waits for both and gives a tuple.
Spawn all the tasks first, and keep the handles. Then await them in order.
A handle gives a Result: turn it into an Option.

## 01-basics/rust/t02_time

`timeout` gives a Result. You only need to know if there is a value.
`select!` with two branches: each one returns its result.
Loop on the try number. Return if it works or if it was the last one. If not, sleep.
Create the interval once, outside of the loop.

## 01-basics/rust/t03_channels

`while let` with `recv().await`: it ends when the channel closes.
Keep the total in a local variable, and match on each message. If nobody waits for the answer, ignore the error.
Two things can fail: sending, and receiving the answer. `.ok()?` handles both.

## 01-basics/rust/t04_limits

Spawn everything into the JoinSet, then loop on `join_next`.
Share the semaphore with an Arc. Inside the task, keep the permit in a variable with a name, not in `_`.

## 01-basics/rust/t05_shutdown

Use `select!` in a loop, and leave the loop when `stop` changes. Return the list after it.
`recv` gives `None` when the jobs are finished: leave the loop then too.
Subscribe twice BEFORE you send. A subscriber does not see the older messages.
Wait for the notification, then return the text.

## 01-basics/rust/t06_blocking

Tokio has a special function for blocking work. It gives a handle to await.
Cut the slice into chunks, and call `yield_now` after each one.
Put the lock in a small block, so it is gone before the sleep.
This lock is async: `.lock().await`. Keep the guard until the end.

## 01-basics/rust/t07_io

Start both reads with `tokio::join!`, or `try_join!` to handle the errors at the same time.
Create the file, write the bytes of each line, and finish with the flush.
Wrap the input in a `BufReader`, then loop on `next_line`.
Open one file, create the other, and let `io::copy` do the rest.

## 01-basics/rust/t08_tcp

`split` gives a reader and a writer. Copy from one to the other.
An endless loop: accept, then spawn a task with `echo`. `accept` also gives the address.
Write everything, shut down YOUR side, then read to the end.

## 02-intermediate/rust/k01_newtype

Trim and change to lower case first. Then cut at the "@", and check that both sides have something.
Lend the String that is inside.
You know that there is an "@": cut there, and take the second part.
Use your own `domain` method in `write!`.

## 02-intermediate/rust/k02_builder

In `build`, each missing value gets its default with `unwrap_or`.
Each method changes `self`, then returns it. For the headers, push a pair of Strings.
Start with the url: turn the missing value into an error with `ok_or`. Then check the timeout.

## 02-intermediate/rust/k03_app_error

Match on the three cases, and write one text for each.
Return a reference to the inner error. Rust turns `Some(error)` into the `dyn` type for you.
Put the error in the right case.
Reading the file: `?` is enough. Parsing: add the line number with `map_err`. The first line is 1.
Start with the text of the error. While there is a source, add ": " and its text, then go to its source.

## 02-intermediate/rust/k04_state_machine

Match on the tuple `(self, event)`. Add a condition to the arm of the cart: it needs an item.
The last arm takes everything else, and gives the event back in `Err`.
`matches!` with two patterns.
`apply` takes the state and gives the next one: this is exactly the shape of `try_fold`.

## 02-intermediate/rust/k05_dependency_injection

The time since `UNIX_EPOCH`, in seconds.
While the oldest call is too old, remove it from the front. Then compare the length with `max`.
Call each notifier, and keep only the errors.

## 02-intermediate/rust/k06_mini_cli

Match on the slice: one item, no item, or anything else. `join` builds the end of the message.
Loop on the lines, with `?`. Add 1, or the number of words.
Start with the arguments: an error writes and returns early. Then handle Help, then count.

## 02-intermediate/rust/k07_shared_cache

Only read the counter.
`get_or_init` on the cell calls `compute` only once. Count inside its closure.
Two threads must get the SAME cell: take it from the map with `entry` and `or_default`, and clone the Arc.
Release the lock of the map before you compute. `cell` already does this if it returns a clone.

## 02-intermediate/rust/k08_worker_pool

One line is enough: lock, then recv. The lock goes away at the end of the function.
`while let` with your `next_job`. Then process and send.
Follow the four steps. Each worker gets a clone of the jobs and a clone of the sender. Drop the sender you have left.
