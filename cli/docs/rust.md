## to_uppercase

A new String in capital letters. `to_lowercase` does the opposite.

```rust
"été".to_uppercase(); // "ÉTÉ"
```

## split_whitespace

The words of a text. Several spaces count as one.

```rust
let words: Vec<&str> = " a  b ".split_whitespace().collect(); // ["a", "b"]
```

## chars

The characters, one by one. A character can take several bytes.

```rust
"né".chars().count(); // 2
```

## rev

The same iterator, from the end.

```rust
(1..4).rev(); // 3, 2, 1
```

## collect

Turns an iterator into a collection. The type you ask for decides which one.

```rust
let letters: Vec<char> = "abc".chars().collect();
let word: String = letters.iter().collect();
```

## split_once

Cuts at the first separator. `None` if there is none.

```rust
"a:b:c".split_once(':'); // Some(("a", "b:c"))
```

## strip_prefix

Removes a beginning, or gives `None` if it is not there. `strip_suffix` does it for the end.

```rust
"#title".strip_prefix('#'); // Some("title")
"file.rs".strip_suffix(".rs"); // Some("file")
```

## len

The size in BYTES for a string, the number of items for a Vec.

```rust
"é".len(); // 2
vec![1, 2, 3].len(); // 3
```

## unwrap_or

The value, or another one if it is `None`. `unwrap_or_else` takes a closure.

```rust
None.unwrap_or(10); // 10
```

## and_then

Continues with a function that also returns an Option. `None` stops the chain.

```rust
Some("4").and_then(|text| text.parse::<u8>().ok()); // Some(4)
```

## Option::filter

Keeps the value only if the test passes.

```rust
Some(3).filter(|n| n % 2 == 0); // None
```

## Option::take

Takes the value out, and leaves `None` in its place.

```rust
let mut slot = Some(1);
let value = slot.take(); // value = Some(1), slot = None
```

## as_deref

From `Option<String>` to `Option<&str>`, without taking the String.

```rust
let name: Option<String> = Some("Ann".into());
name.as_deref().unwrap_or("nobody");
```

## ok_or

From an Option to a Result: you give the error. `ok_or_else` builds it only if needed.

```rust
None::<u8>.ok_or("missing"); // Err("missing")
```

## parse

From text to another type, as a Result. `.ok()` turns it into an Option.

```rust
"42".parse::<u16>(); // Ok(42)
"x".parse::<u16>().ok(); // None
```

## map_err

Changes the error, and leaves the value alone.

```rust
"x".parse::<i32>().map_err(|error| error.to_string());
```

## The ? operator

Gives the value, or returns the error right away. It converts the error with `From`.

```rust
fn double(text: &str) -> Result<i32, ParseIntError> {
    let n: i32 = text.parse()?;
    Ok(n * 2)
}
```

## From and Into

A conversion that cannot fail. Write `From`, and you get `Into` for free. `?` uses it for the errors.

```rust
impl From<io::Error> for AppError {
    fn from(error: io::Error) -> Self {
        AppError::Io(error)
    }
}
```

## Collect into a Result

Stops at the first error. If there is none, you get all the values.

```rust
let numbers: Result<Vec<i32>, _> = ["1", "2"].iter().map(|s| s.parse::<i32>()).collect();
```

## sort_by

Sorts in place with a comparison. Swap `a` and `b` for the opposite order.

```rust
names.sort_by(|a, b| a.len().cmp(&b.len()));
```

## sort_by_key

Sorts by one value of each item.

```rust
users.sort_by_key(|user| user.age);
```

## truncate

Keeps only the first items.

```rust
list.truncate(3);
```

## retain

Keeps the items that pass the test, in place.

```rust
list.retain(|n| *n > 0);
```

## dedup

Removes the equal items that follow each other. Sort first to remove all of them.

```rust
let mut v = vec![1, 1, 2, 1];
v.dedup(); // [1, 2, 1]
```

## windows

Slices of n items that overlap.

```rust
[1, 2, 3].windows(2); // [1, 2], [2, 3]
```

## chunks

Slices of n items that do not overlap. The last one can be shorter.

```rust
[1, 2, 3].chunks(2); // [1, 2], [3]
```

## binary_search

A fast search in a sorted list. `Err` holds the place where the value should go.

```rust
[1, 3, 5].binary_search(&3); // Ok(1)
[1, 3, 5].binary_search(&4); // Err(2)
```

## drain

Takes a range of items out of a Vec, and gives them.

```rust
let first: Vec<i32> = list.drain(..2).collect();
```

## first and last

The item at each end, as an Option.

```rust
[1, 2, 3].last(); // Some(&3)
```

## filter

Keeps the items that pass the test. The closure receives a reference.

```rust
(1..=6).filter(|n| n % 3 == 0); // 3, 6
```

## map

Changes each item.

```rust
["a", "b"].iter().map(|s| s.len());
```

## sum

Adds everything. You must say the type.

```rust
let total: u32 = [1, 2, 3].iter().sum(); // 6
```

## enumerate

Adds the index before each item, from 0.

```rust
for (i, line) in text.lines().enumerate() {}
```

## zip

Walks two iterators together. It stops with the shorter one.

```rust
let pairs: Vec<_> = ["a", "b"].iter().zip([1, 2]).collect();
```

## fold

Builds one value from all the items. The first argument is the start.

```rust
[1, 2, 3].iter().fold(10, |total, n| total + n); // 16
```

## partition

Two collections: the items that pass the test, and the others.

```rust
let (small, big): (Vec<i32>, Vec<i32>) = list.into_iter().partition(|n| *n < 10);
```

## position

The index of the first item that passes the test.

```rust
[5, 6, 7].iter().position(|n| *n == 6); // Some(1)
```

## any and all

Is it true for one item? For every item? They stop as soon as they know.

```rust
[1, 2].iter().any(|n| *n > 1); // true
[1, 2].iter().all(|n| *n > 1); // false
```

## flat_map

Each item gives several items, all in one flat iterator.

```rust
["a b", "c"].iter().flat_map(|s| s.split(' ')); // a, b, c
```

## take_while

Takes the items until the test fails for the first time.

```rust
[1, 2, 9, 1].iter().take_while(|n| **n < 5); // 1, 2
```

## max_by_key

The item with the biggest key. If two are equal, you get the last one.

```rust
words.iter().max_by_key(|word| word.len());
```

## HashMap::entry

The place of a key, empty or not. `or_insert` puts a value if it is empty, and gives a `&mut`.

```rust
let stock: &mut i32 = map.entry("apple").or_insert(0);
*stock += 5;
```

## or_default

Like `or_insert`, with the default value of the type: 0, "", an empty Vec...

```rust
groups.entry(city).or_default().push(name);
```

## HashMap::get

A reference to the value. `copied` or `cloned` gives the value itself.

```rust
map.get("apple").copied().unwrap_or(0);
```

## HashMap::insert

Puts a value, and gives back the old one.

```rust
map.insert("a", 1); // None
map.insert("a", 2); // Some(1)
```

## HashSet

Unique values. `intersection` gives what is in both, in no special order.

```rust
let common: Vec<_> = a.intersection(&b).collect();
```

## BTreeMap

A map whose keys are always sorted. `range` reads only a part.

```rust
for (year, name) in map.range(1990..2000) {}
```

## Display

How a value is shown with `{}`. You also get `to_string()`.

```rust
impl fmt::Display for Point {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "({}, {})", self.x, self.y)
    }
}
```

## Default

The value to start with. `derive` works when every field has one.

```rust
#[derive(Default)]
struct Options { verbose: bool, level: u8 }
let options = Options { level: 3, ..Default::default() };
```

## FromStr

Makes `"...".parse()` work for your type.

```rust
impl FromStr for Celsius {
    type Err = ParseFloatError;
    fn from_str(text: &str) -> Result<Self, Self::Err> {
        Ok(Celsius(text.parse()?))
    }
}
```

## Iterator

Write only `next`: you get `map`, `filter` and all the others.

```rust
impl Iterator for Countdown {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        self.0 = self.0.checked_sub(1)?;
        Some(self.0)
    }
}
```

## write! and writeln!

Like `print!`, but into a formatter, a file, a socket or a Vec. It returns a Result.

```rust
writeln!(output, "total: {}", total)?;
```

## from_str_radix

Reads a number in another base: 16 for hexadecimal.

```rust
u8::from_str_radix("1f", 16); // Ok(31)
```

## &mut

Borrows a value to change it. There can be only one `&mut` at a time.

```rust
fn grow(size: &mut u32) {
    *size += 1;
}
```

## mem::take, replace, swap

Move a value out of a `&mut`, and leave another one in its place.

```rust
let old = std::mem::take(&mut self.items); // leaves an empty Vec
let old = std::mem::replace(&mut self.name, "new".into());
std::mem::swap(&mut a, &mut b);
```

## Cow

Borrowed or Owned: copies only when it must change something.

```rust
fn clean(text: &str) -> Cow<'_, str> {
    if text.contains('\t') { Cow::Owned(text.replace('\t', " ")) } else { Cow::Borrowed(text) }
}
```

## Lifetimes

`'a` says that the result borrows from this argument, and cannot live longer than it.

```rust
fn first_line<'a>(text: &'a str, other: &str) -> &'a str {
    text.lines().next().unwrap_or("")
}
```

## Box

A value on the heap. A type that contains itself needs it, to have a known size.

```rust
enum Expr { Number(i32), Negate(Box<Expr>) }
```

## Rc

Several owners for one value, in one thread. `clone` only adds 1 to a counter.

```rust
let a = Rc::new("data");
let b = Rc::clone(&a);
Rc::strong_count(&a); // 2
```

## RefCell

Lets you change a value behind a `&`. The rules are checked when it runs: two `borrow_mut` at once panic.

```rust
let cell = RefCell::new(vec![1]);
cell.borrow_mut().push(2);
cell.borrow().len(); // 2
```

## Weak

A link that does not keep the value alive. Use it from the child to the parent, to avoid a cycle.

```rust
let weak = Rc::downgrade(&parent);
weak.upgrade(); // Some(Rc), or None if it is gone
```

## Path

A path, and functions to read it. The parts are `OsStr`: `to_str` gives a `&str`.

```rust
let path = Path::new("/docs/cv.pdf");
path.extension(); // Some("pdf")
path.file_stem(); // Some("cv")
path.parent(); // Some("/docs")
```

## Path::join

Builds a new path. `with_extension` changes only the extension.

```rust
Path::new("/docs").join("a.txt").with_extension("md"); // "/docs/a.md"
```

## fs::read_to_string

A whole file in a String. `fs::write` creates or replaces a file.

```rust
let text = fs::read_to_string("notes.txt")?;
fs::write("copy.txt", &text)?;
```

## fs::create_dir_all

Creates a folder and its parents. It does not fail if it exists.

```rust
fs::create_dir_all("a/b/c")?;
```

## fs::read_dir

The entries of a folder. Each one is a Result.

```rust
for entry in fs::read_dir("src")? {
    let path = entry?.path();
}
```

## fs::metadata

The size and the type of a file.

```rust
fs::metadata("photo.jpg")?.len(); // bytes
```

## BufRead

Reads line by line. `lines` removes the `\n`, `read_line` keeps it and returns 0 at the end.

```rust
for line in reader.lines() {
    let line = line?;
}
```

## Read

Reads bytes. `read_to_string` reads all the rest.

```rust
let mut text = String::new();
input.read_to_string(&mut text)?;
```

## Write

Writes bytes. `flush` sends what still waits in a buffer.

```rust
output.write_all(b"hello")?;
output.flush()?;
```

## BufReader

Adds a buffer around a reader: fewer system calls, and you get `lines`.

```rust
let reader = BufReader::new(File::open("big.log")?);
```

## impl Trait arguments

The function accepts any type with this trait: a file, a socket, or a Vec in a test.

```rust
fn save(mut output: impl Write) -> io::Result<()> {
    writeln!(output, "ok")
}
```

## env::var

An environment variable, as a Result.

```rust
env::var("HOME").unwrap_or_else(|_| "/".to_string());
```

## Command

Runs a program. `output` waits and gives its text, `status` waits and gives only its code.

```rust
let output = Command::new("ls").args(["-l", "/tmp"]).output()?;
output.status.success();
String::from_utf8_lossy(&output.stdout);
```

## Duration

An amount of time.

```rust
Duration::from_millis(1500).as_secs_f64(); // 1.5
```

## Instant

A clock to measure. `elapsed` gives a Duration.

```rust
let start = Instant::now();
let time = start.elapsed();
```

## match

Tests patterns in order, and must cover every case. `if` adds a condition.

```rust
match age {
    0 => "baby",
    1..=17 => "child",
    n if n > 100 => "wow",
    _ => "adult",
}
```

## Slice patterns

Matches the shape of a list. `..` is "the rest", and `@` gives it a name.

```rust
match words {
    ["add", item] => add(item),
    ["say", rest @ ..] => say(rest),
    _ => help(),
}
```

## matches!

True if the value has this pattern.

```rust
matches!(letter, 'a'..='z' | '_');
```

## if let

Runs only if the pattern matches.

```rust
if let Some(name) = user.name {
    greet(&name);
}
```

## let else

Takes the value out, or leaves the function.

```rust
let Some(id) = find(name) else {
    return None;
};
```

## while let

Continues as long as the pattern matches.

```rust
while let Some(job) = stack.pop() {
    run(job);
}
```

## VecDeque

A queue: fast at both ends. `rotate_left` moves the first items to the end.

```rust
let mut queue = VecDeque::from([1, 2, 3]);
queue.push_back(4);
queue.pop_front(); // Some(1)
queue.rotate_left(1); // [3, 4, 2]
```

## BinaryHeap

Always gives the BIGGEST item first.

```rust
let mut heap = BinaryHeap::from([2, 9, 4]);
heap.pop(); // Some(9)
```

## Reverse

Turns the order around. In a heap, the smallest then comes out first.

```rust
heap.push(Reverse(5));
let Some(Reverse(smallest)) = heap.pop() else { return };
```

## thread::spawn

Starts a thread. `move` gives it the values it uses.

```rust
let handle = thread::spawn(move || work(data));
```

## JoinHandle::join

Waits for the thread and gives its result. `Err` if it panicked.

```rust
let result = handle.join().unwrap();
```

## thread::scope

Threads that can borrow: they all finish before the scope ends.

```rust
thread::scope(|s| {
    let a = s.spawn(|| left.len());
    let b = s.spawn(|| right.len());
    a.join().unwrap() + b.join().unwrap()
});
```

## mpsc::channel

Many senders, one receiver. Clone the sender for each thread.

```rust
let (sender, receiver) = mpsc::channel();
let other = sender.clone();
thread::spawn(move || other.send(1).unwrap());
```

## Receiver

`recv` waits. A loop reads until every sender is gone, so `drop` the first one.

```rust
drop(sender);
for value in receiver {}
```

## try_recv and recv_timeout

`try_recv` never waits. `recv_timeout` waits, but not forever.

```rust
receiver.try_recv(); // Err(Empty) or Err(Disconnected)
receiver.recv_timeout(Duration::from_millis(50));
```

## Arc

Like `Rc`, but for several threads. Clone it before you move it.

```rust
let shared = Arc::new(data);
let copy = Arc::clone(&shared);
thread::spawn(move || copy.len());
```

## Mutex

One thread at a time. The lock opens again when the guard is dropped.

```rust
let total = Mutex::new(0);
*total.lock().unwrap() += 1;
```

## RwLock

Many readers together, or one writer alone.

```rust
let config = RwLock::new(String::new());
config.read().unwrap().len();
config.write().unwrap().push('a');
```

## Atomics

A number or a boolean that threads can change without a lock. They return the OLD value.

```rust
let hits = AtomicU64::new(0);
hits.fetch_add(1, Ordering::Relaxed); // 0
hits.load(Ordering::Relaxed); // 1
flag.swap(true, Ordering::AcqRel); // the value before
```

## Ordering

`Relaxed` for a simple counter. `Release` to publish and `Acquire` to read, when other data depends on it. `SeqCst` is the strictest.

## LazyLock

A global value, built the first time you use it.

```rust
static WORDS: LazyLock<Vec<&str>> = LazyLock::new(|| "a b c".split(' ').collect());
```

## OnceLock

A place you can fill one time only. `get_or_init` fills it if it is empty.

```rust
static NAME: OnceLock<String> = OnceLock::new();
NAME.get_or_init(|| "first".to_string());
```

## Condvar

Lets a thread sleep until a condition changes. It gives the lock back while it waits.

```rust
let guard = condvar.wait_while(mutex.lock().unwrap(), |ready| !*ready).unwrap();
```

## wait_timeout_while

The same with a limit. The second value tells you if the time ran out.

```rust
let (guard, result) = condvar.wait_timeout_while(lock, limit, |ready| !*ready).unwrap();
result.timed_out();
```

## notify_all

Wakes every thread that waits. `notify_one` wakes only one. Change the value first.

```rust
*mutex.lock().unwrap() = true;
condvar.notify_all();
```

## Future::poll

"Are you ready?" The answer is `Ready(value)`, or `Pending`. A future does nothing until someone polls it.

```rust
match future.as_mut().poll(&mut context) {
    Poll::Ready(value) => value,
    Poll::Pending => sleep(),
}
```

## Waker

A future that is pending keeps it, and calls `wake` when it can go on.

```rust
self.waker = Some(context.waker().clone());
waker.wake();
```

## Wake

Write this trait to choose what `wake` does. An `Arc` of your type becomes a Waker.

```rust
let waker = Waker::from(Arc::new(MyWaker));
let mut context = Context::from_waker(&waker);
```

## pin!

Fixes a future in its place, because `poll` needs a pinned one.

```rust
let mut future = pin!(future);
```

## thread::park

Puts this thread to sleep. `unpark` wakes it from another one, even if it comes first.

```rust
let me = thread::current();
thread::spawn(move || me.unpark());
thread::park();
```

## async and await

An `async fn` returns a future. `.await` waits for it, and lets the other tasks work.

```rust
let page = load(url).await;
```

## tokio::join!

Runs several futures together, in the same task, and waits for all of them.

```rust
let (a, b) = tokio::join!(load(1), load(2));
```

## tokio::spawn

Starts a task that works on its own. The handle gives its result, and `abort` stops it.

```rust
let handle = tokio::spawn(async move { work(data).await });
let result = handle.await.unwrap();
handle.abort();
```

## time::sleep

Waits without blocking the thread. Never use `thread::sleep` in async code.

```rust
time::sleep(Duration::from_millis(100)).await;
```

## time::timeout

`Err` if the future is not ready in time.

```rust
let answer = time::timeout(Duration::from_secs(1), load()).await; // Result<_, Elapsed>
```

## tokio::select!

Waits for several futures, runs the branch of the first one, and drops the others.

```rust
tokio::select! {
    message = receiver.recv() => handle(message),
    _ = time::sleep(limit) => println!("too late"),
}
```

## time::interval

Ticks at a regular rate. The first tick comes right away.

```rust
let mut interval = time::interval(Duration::from_secs(1));
interval.tick().await;
```

## sync::mpsc

The async channel. It has a size: `send` waits when it is full. `recv` gives `None` when every sender is gone.

```rust
let (sender, mut receiver) = mpsc::channel(32);
sender.send(1).await.unwrap();
while let Some(value) = receiver.recv().await {}
```

## sync::oneshot

A channel for ONE value. Perfect for an answer.

```rust
let (answer, wait) = oneshot::channel();
answer.send(42).unwrap();
wait.await.unwrap(); // 42
```

## Actor

One task owns the state and reads messages in a loop. Nobody else touches it: no lock needed. To get an answer, put a oneshot sender in the message.

```rust
enum Message {
    Read { answer: oneshot::Sender<String> },
}
```

## JoinSet

A group of tasks. `join_next` gives the results as they finish, not in order.

```rust
let mut tasks = JoinSet::new();
tasks.spawn(work(1));
while let Some(result) = tasks.join_next().await {}
```

## Semaphore

A number of permits. Each one goes back when it is dropped, so keep it in a variable.

```rust
let limit = Arc::new(Semaphore::new(3));
let permit = limit.clone().acquire_owned().await.unwrap();
drop(permit);
```

## sync::watch

Shares the LAST value with many readers. `changed` waits for a new one.

```rust
let (sender, mut receiver) = watch::channel(false);
sender.send(true).unwrap();
receiver.changed().await.unwrap();
*receiver.borrow(); // true
```

## sync::broadcast

Each subscriber receives every message sent after it subscribed.

```rust
let (sender, _) = broadcast::channel(16);
let mut receiver = sender.subscribe();
```

## sync::Notify

Wakes a task, without any data.

```rust
notify.notify_one();
notify.notified().await;
```

## spawn_blocking

Moves slow sync code to a thread made for that. Tokio's own threads stay free.

```rust
let hash = task::spawn_blocking(move || slow_hash(&data)).await.unwrap();
```

## yield_now

Lets the other tasks work, then continues. Call it in a long loop.

```rust
task::yield_now().await;
```

## Which Mutex

The one of `std` by default: fast, but never hold it across an `.await`. The one of `tokio` only if you must.

```rust
{
    let mut list = mutex.lock().unwrap();
    list.push(1);
} // unlocked here
send().await;
```

## tokio::fs

The functions of `std::fs`, with `.await`.

```rust
let text = tokio::fs::read_to_string("a.txt").await?;
```

## AsyncReadExt

Import it to read: `read`, `read_exact`, `read_to_string`. `read` gives 0 at the end.

```rust
let mut text = String::new();
stream.read_to_string(&mut text).await?;
```

## AsyncWriteExt

Import it to write: `write_all`, `flush`, `shutdown`.

```rust
stream.write_all(b"hello\n").await?;
stream.flush().await?;
```

## AsyncBufReadExt

Lines, the async way.

```rust
let mut lines = BufReader::new(stream).lines();
while let Some(line) = lines.next_line().await? {}
```

## io::copy

Sends everything from a reader to a writer, and gives the number of bytes.

```rust
io::copy(&mut reader, &mut writer).await?;
```

## TcpListener

Waits for connections. Port 0 picks a free one. Start one task for each client.

```rust
let listener = TcpListener::bind("127.0.0.1:0").await?;
let (socket, address) = listener.accept().await?;
```

## TcpStream

A connection. `split` gives one half to read and one to write.

```rust
let mut socket = TcpStream::connect(address).await?;
let (mut reader, mut writer) = socket.split();
```

## shutdown

Says that you have nothing more to send. The other side then reads the end.

```rust
writer.shutdown().await?;
```

## Newtype

A struct around one private value. The only way to build it checks the value, so it is always right.

```rust
pub struct Age(u8);
```

## TryFrom

A conversion that can fail. You also get `try_into`.

```rust
impl TryFrom<i32> for Age {
    type Error = String;
    fn try_from(n: i32) -> Result<Self, Self::Error> {
        u8::try_from(n).map(Age).map_err(|_| "wrong age".into())
    }
}
```

## Enum of errors

One case for each thing that can go wrong. The caller can match on it.

```rust
#[derive(Debug, PartialEq)]
enum LoadError { Missing, TooBig(usize) }
```

## Builder

Each method takes `mut self`, changes it and returns it: the calls form a chain.

```rust
fn title(mut self, title: impl Into<String>) -> Self {
    self.title = Some(title.into());
    self
}
```

## impl Into<String>

Accepts a `&str` or a `String`.

```rust
fn hello(name: impl Into<String>) {
    let name: String = name.into();
}
```

## Error trait

Makes your type a real error. It needs Debug and Display. `source` gives the error behind it.

```rust
impl Error for ConfigError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        Some(&self.cause)
    }
}
```

## Enum with data

Each state holds only what exists in that state: a wrong state cannot be written.

```rust
enum Door { Open, Locked { code: u32 } }
```

## Methods that take self

They use up the old value. Nobody can use the old state by mistake.

```rust
fn open(self) -> Door {
    Door::Open
}
```

## match on a tuple

Tests two values at the same time.

```rust
match (state, event) {
    (Door::Locked { code }, Event::Enter(n)) if n == code => Door::Open,
    (state, _) => state,
}
```

## Trait

What a type can do. The code depends on the trait, and a test gives its own version.

```rust
trait Mailer {
    fn send(&self, to: &str);
}
```

## Generics or dyn

`<M: Mailer>` picks the type when it compiles. `Box<dyn Mailer>` picks it when it runs, so a list can mix several.

```rust
struct App<M: Mailer> { mailer: M }
let all: Vec<Box<dyn Mailer>> = vec![Box::new(Smtp), Box::new(Fake)];
```

## Clone with an Arc inside

Cloning the struct clones only the Arc: every copy shares the same data.

```rust
#[derive(Clone)]
struct Store { inner: Arc<Mutex<Vec<String>>> }
```

## Shared receiver

A channel has one receiver. To share it between workers, put it in a Mutex, and lock only while you take a job.

```rust
let job = receiver.lock().await.recv().await;
```

## drop(sender)

When the last sender is gone, `recv` gives `None`, and the workers stop.

```rust
drop(sender);
```

## to_be_bytes

A number as bytes, the biggest first: the order of the network.

```rust
258u32.to_be_bytes(); // [0, 0, 1, 2]
```

## from_be_bytes

The opposite. It wants an array of the exact size: `try_into` makes one from a slice.

```rust
u16::from_be_bytes([1, 2]); // 258
let n = u32::from_be_bytes(bytes[0..4].try_into().ok()?);
```

## extend_from_slice

Adds a slice at the end of a Vec.

```rust
bytes.extend_from_slice(b"abc");
```

## split_first

The first item, and the rest.

```rust
[1, 2, 3].split_first(); // Some((&1, &[2, 3]))
```

## slice.get

Like `[a..b]`, but gives `None` when it is out of range. `[a..b]` panics.

```rust
b"abc".get(1..9); // None
```

## next_multiple_of

Rounds up, for example to align on 8 bytes.

```rust
13usize.next_multiple_of(8); // 16
```

## split

Cuts at each separator. An empty text still gives one empty part.

```rust
"a,b".split(','); // "a", "b"
"".split(','); // ""
```

## contains

Is the value in the list?

```rust
[1, 2, 3].contains(&2); // true
```

## iter_mut and find

Finds an item that you can change.

```rust
if let Some(user) = users.iter_mut().find(|user| user.id == 7) {
    user.visits += 1;
}
```

## Circular index

`%` brings the index back to 0 at the end.

```rust
index = (index + 1) % list.len();
```

## min

The smaller of two values.

```rust
std::cmp::min(7, 5); // 5
7.min(5); // 5
```

## Shifts

`<<` moves the bits to the left, `>>` to the right. Two u32 make one u64.

```rust
let both = (high as u64) << 32 | low as u64;
let high = both >> 32;
```

## Hexadecimal format

`X` for capital letters. `08` fills with zeros to get 8 digits.

```rust
format!("{:X}", 255); // "FF"
format!("{:08X}", 255); // "000000FF"
```

## binary_search_by

A binary search with your own comparison: say how the item compares to what you want.

```rust
users.binary_search_by(|user| user.id.cmp(&42));
```

## partition_point

In a sorted list, the first index where the test becomes false.

```rust
[1, 3, 5, 7].partition_point(|n| *n < 5); // 2
```

## cmp

Compares two values: Less, Equal or Greater. `then` breaks a tie.

```rust
a.age.cmp(&b.age).then(a.name.cmp(&b.name));
```

## Compare enums

Add `PartialEq` to use `==`. Add `PartialOrd` and `<` follows the order of the cases.

```rust
#[derive(PartialEq, PartialOrd)]
enum Level { Low, High }
Level::Low < Level::High; // true
```

## sort

Sorts in place, from the smallest.

```rust
list.sort();
```

## Pool

Keep the connections in a Vec: `pop` to lend one, `push` to take it back. A semaphore limits how many are out.

```rust
let connection = idle.lock().unwrap().pop();
```
