# Katas (型)

Small coding exercises to do by hand. The goal is to know the common APIs so well that you understand them as soon as you see them in a project.

One file = one kata. It takes 10 minutes at most, and each function is independent.

## How to use it

1. Open a file in `src/`. The top of the file lists the useful APIs, but not where to use them.
2. Replace each `TODO` or `todo!()` until the test passes.
3. Stuck for more than 2 minutes? Read the docs. After 10 minutes, open the same file in `solutions/`.
4. Do it again from memory a few days later. This is how you really learn it.

Turn off AI autocomplete in your editor for this folder.

You need Node.js, pnpm and Rust. From the root of the repo, install the packages once:

```bash
pnpm install
```

Then start a kata:

```bash
cd node && pnpm kata 01
```

```bash
cd rust && cargo test --test 's01*'
```

```bash
cd react && pnpm kata 01
```

The `internals/` katas work the same way, from their own folder:

```bash
cd internals/react && pnpm kata r01
```

```bash
cd internals/postgres && cargo test --test 'p01*'
```

With pnpm, the test runs again each time you save. With Cargo, a kata you have not done yet fails with `not yet implemented`. This is normal.

## Two levels

- **Basics:** `node/`, `rust/` and `react/`. The APIs you use every day, from the easiest kata to the hardest.
- **Advanced:** `internals/`. How Node, React and Postgres work inside.

## Node.js (`node/`)

| Kata | Topic |
| --- | --- |
| 01 → 04 | path, fs, URL, Buffer |
| 05 → 08 | events, process and os, util, timers and AbortController |
| 09 → 12 | streams, readline, zlib, crypto |
| 13 → 17 | http, child_process, worker_threads, AsyncLocalStorage, net |

## Rust (`rust/`)

| Kata | Topic |
| --- | --- |
| s01 → s05 | String, Option, Result, Vec, iterators |
| s06 → s09 | maps, traits, ownership, Box / Rc / RefCell |
| s10 → s14 | Path and fs, io, Command and Duration, match, queues |
| c01 → c05 | threads, channels, Mutex / RwLock, atomics, Condvar |
| c06 | a tiny async runtime with only the std (the bridge to Tokio) |
| t01 → t08 | Tokio: tasks, time, channels, limits, clean shutdown, blocking code, io, TCP |

## React (`react/`)

| Kata | Topic |
| --- | --- |
| 01 → 02 | JSX, props and children |
| 03 → 06 | useState, immutable state, events and forms, computed values and shared state |
| 07 → 09 | useEffect, useRef, fetching data |
| 10 → 12 | custom hooks, useReducer, context |
| 13 → 14 | memo / useMemo / useCallback, Suspense and error boundaries |
| 15 → 16 | actions (forms, optimistic updates), useId, portals, external stores |

## Internals (`internals/`)

These katas come from the articles on [alexandretrotel.org](https://www.alexandretrotel.org). There is one folder per series.

### Node internals (`internals/node/`, in JavaScript)

| Kata | Article |
| --- | --- |
| i01 | The event loop |
| i02 | Streams and backpressure |
| i03 | Buffers |
| i04 | Modules (write `require` again) |
| i05 | The thread pool, Blocking the loop |

### React internals (`internals/react/`, in JavaScript)

| Kata | Article |
| --- | --- |
| r01 | What React is (JSX, elements) |
| r02, r03 | Back to hooks (`useState`, `useMemo`, `useRef`) |
| r04 → r07 | The render phase (lanes, work loop, keys, Suspense) |

### Postgres internals (`internals/postgres/`, in Rust)

| Kata | Article |
| --- | --- |
| p01 | Wire protocol |
| p02 | Storage on disk |
| p03 | MVCC and transactions |
| p04 | Shared buffers |
| p05 | WAL |
| p06 | Indexes |
| p07 | Locks |
| p08 | Connection pooling (do t04 in `rust/` first) |

## Where to start

Do one or two katas per day, in order: Node, Rust, React, or a mix. When you know the basics, move to `internals/`. For example, do all of `react/` before `internals/react/`.
