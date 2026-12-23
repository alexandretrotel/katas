# Katas (型)

Small coding exercises to do by hand. The goal is to know the common APIs so well that you understand them as soon as you see them in a project.

Each kata is one file with a few small functions. It takes 10 minutes at most, and the tests tell you when it is right:

```js
// "photo.min.jpg" → ".jpg"; "Makefile" → ""
export function extension(file) {
  throw new Error("TODO"); // your turn
}
```

## Quick start

You only need [mise](https://mise.jdx.dev/getting-started.html). It installs the right versions of Node.js, pnpm and Rust for you.

```bash
git clone https://github.com/alexandretrotel/katas.git
cd katas
mise trust
mise run setup
```

Then start a kata with its folder and its number:

```bash
mise run kata basics/node 01
```

## Katas

| Folder | Level | Katas | Topics |
| --- | --- | --- | --- |
| [`basics/node`](basics/node/src) | Basics | `01` → `17` | path, fs, streams, crypto, http, workers |
| [`basics/rust`](basics/rust/src) | Basics | `s01` → `s14` | the standard library |
| | | `c01` → `c06` | threads, channels, locks, atomics |
| | | `t01` → `t08` | Tokio |
| [`basics/react`](basics/react/src) | Basics | `01` → `16` | props, state, effects, context, Suspense, actions |
| [`internals/node`](internals/node/src) | Advanced | `i01` → `i05` | event loop, backpressure, modules |
| [`internals/react`](internals/react/src) | Advanced | `r01` → `r07` | elements, hooks, lanes, work loop |
| [`internals/postgres`](internals/postgres/src) | Advanced | `p01` → `p08` | wire protocol, MVCC, WAL, indexes, locks |

In each folder, go in order: the katas get harder. Do the basics first, then the internals. These come from the articles on [alexandretrotel.org](https://www.alexandretrotel.org).

## How to practice

1. Open the file in `src/`. The top lists the useful APIs, but not where to use them.
2. Replace each `TODO` until the tests pass. For Node.js and React, they run again each time you save.
3. Stuck? Read the docs first, then look at the same file in `solutions/`.
4. Do it again from memory a few days later. This is how you really learn it.

Turn off AI autocomplete in your editor for this folder.

## License

[MIT](LICENSE)
