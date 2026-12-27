## 03-advanced/postgres/p01_wire_protocol

The length counts its own 4 bytes, the text, and the zero at the end. Write it as a u32, in big-endian.
Take the type first, then the length. Use `get` with a range: a `None` means that the message is not complete.
Loop on `next_message`, and continue with the rest that it gives you.
Look at the first byte only. A byte is written `b'I'`.

## 03-advanced/postgres/p02_storage

Remove the two parentheses, cut at the comma, then parse both sides. Each step can use `?`.
A division gives the segment. The rest of the division gives the page in this segment: how many bytes before it?
The first segment has no number in its name.
Before each column, move up to the next multiple of its alignment. Then add its size.

## 03-advanced/postgres/p03_mvcc

Cut at ":" and parse the parts. For the list, an empty text still gives one empty part: ignore it.
Three cases, in the order of the comment.
Two questions: is the creation finished? And is the row still alive for this snapshot?
Change the `xmax` of the last version first, then push the new one.

## 03-advanced/postgres/p04_shared_buffers

Find the slot with this page, as mutable. Then raise its usage, but not over 5.
A loop: keep the current index, move the hand with `%`, then look at the usage of the slot.
Try `hit` first. If it fails, `evict` gives you the index to fill.

## 03-advanced/postgres/p05_wal

Cut at "/", and read both halves in base 16. Then move the high half 32 bits to the left.
The high half is after a shift. For the low half, keep only the last 32 bits.
The high half is after a shift of 32. For the last part, divide the low half by the size of a segment.
Keep the records from the checkpoint, and insert each value. The last one wins.

## 03-advanced/postgres/p06_indexes

`binary_search_by` gives a Result with the index. Compare the key of each entry with yours.
Find the first index where the key is not smaller, then take everything from there.
Same start, on the country. Then go on while the country is the same.
There is no short way here: the number of entries read is the whole length.

## 03-advanced/postgres/p07_locks

Is one of the two an `AccessExclusive`?
Look at both lists, one after the other, and ask `conflicts` for each lock.
Follow the map, and save each process you see. Back at `pid`: found. A process you already saw: stop.
Sort, then return the list.

## 03-advanced/postgres/p08_pool

The semaphore gets `max`, the list is empty and the counter is 0. For `opened`, read the counter.
Try `pop` first. Only when it is empty, add 1 to the counter. It returns the OLD value, so add 1 again.
Keep the permit in a variable until the end. Do not hold the lock of the list during the sleep.
