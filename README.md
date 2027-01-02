# Katas (型)

Small coding exercises to do by hand. The goal is to know the common APIs so well that you understand them as soon as you see them in a project.

Each kata is one file with a few small functions. It takes 10 minutes at most, and the tests tell you when it is right:

```ts
// "photo.min.jpg" → ".jpg"; "Makefile" → ""
export function extension(file: string): string {
  throw new Error("TODO"); // your turn
}
```

## Quick start

You need [fnm](https://github.com/Schniz/fnm), [pnpm](https://pnpm.io/installation) and [rustup](https://rustup.rs). They pick the right versions of Node.js, pnpm and Rust for you.

```bash
git clone https://github.com/alexandretrotel/katas.git
cd katas
fnm use --install-if-missing
pnpm learn
```

The first time, it installs the packages. Then it plans your session with up to 3 katas to review and one new kata. It runs the tests each time you save. When they all pass, press `n` for the next one. If you are stuck, press `h` for a hint or `d` for the docs of the kata.

Run it once a day. You never choose between learning and reviewing, because the session does it for you.

## Commands

| Command                     | What it does               |
| --------------------------- | -------------------------- |
| `pnpm learn`                | Start today's session      |
| `pnpm learn basics/react`   | Only one level or folder   |
| `pnpm learn basics/node/01` | Only one kata              |
| `pnpm typecheck`            | Check the TypeScript types |
| `pnpm format`               | Format all the files       |

The katas you finished, and when to review them, are in `.progress`. Git ignores this file, so your progress stays on your computer.

## Reviews

A finished kata comes back for review after 1 day, then 3, 7, 14 and 30 days. If you used the hint or the docs, it stays at the same step. If you quit before the tests pass, it comes back next session.

For a review, your answer goes to `.review/` and the file starts empty again. When you leave the kata, even with `q`, your answer comes back.

## Katas

| Folder                                                     | Katas | Topics                                               |
| ---------------------------------------------------------- | ----- | ---------------------------------------------------- |
| [`01-basics/node`](katas/01-basics/node/src)               | 17    | path, fs, streams, crypto, http, workers             |
| [`01-basics/rust`](katas/01-basics/rust/src)               | 28    | standard library, threads, channels, locks, Tokio    |
| [`01-basics/react`](katas/01-basics/react/src)             | 16    | props, state, effects, context, Suspense, actions    |
| [`01-basics/web`](katas/01-basics/web/src)                 | 16    | DOM, events, storage, fetch, streams, crypto         |
| [`01-basics/effect`](katas/01-basics/effect/src)           | 16    | effects, errors, services, layers, fibers, Schema    |
| [`02-intermediate/node`](katas/02-intermediate/node/src)   | 8     | retry, cache, router, middleware, job queue          |
| [`02-intermediate/rust`](katas/02-intermediate/rust/src)   | 8     | newtype, builder, errors, state machine, worker pool |
| [`02-intermediate/react`](katas/02-intermediate/react/src) | 8     | search, forms, modal, tabs, query cache, undo        |
| [`03-advanced/node`](katas/03-advanced/node/src)           | 5     | event loop, backpressure, modules                    |
| [`03-advanced/react`](katas/03-advanced/react/src)         | 7     | elements, hooks, lanes, work loop                    |
| [`03-advanced/postgres`](katas/03-advanced/postgres/src)   | 8     | wire protocol, MVCC, WAL, indexes, locks             |

In each folder, go in order: the katas get harder. Do the basics first, then intermediate, then advanced. The advanced katas come from the articles on [alexandretrotel.org](https://www.alexandretrotel.org).

## How to practice

1. Open the file in `src/`. The top lists the useful APIs, but not where to use them.
2. Replace each `TODO` until the tests pass.
3. Stuck? Press `d` for the docs, then `h` for a hint. If it is not enough, look at the same file in `solutions/`.
4. Do it again from memory when the session brings it back. This is how you really learn it.

To empty a kata, take the first version back. This deletes your answer:

```bash
git restore --source origin/main katas/01-basics/node/src/01-path.ts
```

Turn off AI autocomplete in your editor for this folder.

## License

[MIT](LICENSE)
