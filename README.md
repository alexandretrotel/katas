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

You only need [mise](https://mise.jdx.dev/getting-started.html). It installs the right versions of Node.js, pnpm and Rust for you.

```bash
git clone https://github.com/alexandretrotel/katas.git
cd katas
mise trust
mise run setup
```

Then start:

```bash
mise run learn
```

It opens the first kata and runs its tests each time you save:

```
Katas (型)   12/105 done   ██░░░░░░░░░░░░░░░░░░

katas/basics/node/src/02-fs.ts   4/7

  ✓ readJson
  ✗ size
  ...

[n] next   [p] previous   [h] hint   [s] solution   [l] list   [q] quit
```

| Command | What it does |
| --- |
| `mise run learn` | Continue where you stopped |
| `mise run learn basics/react` | Only one level or folder |
| `mise run review` | Do again the katas you finished more than 3 days ago |
| `mise run kata basics/node 01` | Only one kata, without the progress |
| `mise run types` | Check the TypeScript types |

Your progress is in `.progress.json`. Commit it with your answers. `review` empties a kata only when your answer is in git.

## Katas

| Folder | Katas | Topics |
| --- | --- | --- |
| [`basics/node`](katas/basics/node/src) | `01` → `17` | path, fs, streams, crypto, http, workers |
| [`basics/rust`](katas/basics/rust/src) | `s01` → `s14` | the standard library |
| | `c01` → `c06` | threads, channels, locks, atomics |
| | `t01` → `t08` | Tokio |
| [`basics/react`](katas/basics/react/src) | `01` → `16` | props, state, effects, context, Suspense, actions |
| [`intermediate/node`](katas/intermediate/node/src) | `01` → `08` | retry, cache, router, middleware, job queue |
| [`intermediate/rust`](katas/intermediate/rust/src) | `k01` → `k08` | newtype, builder, errors, state machine, worker pool |
| [`intermediate/react`](katas/intermediate/react/src) | `01` → `08` | search, forms, modal, tabs, query cache, undo |
| [`advanced/node`](katas/advanced/node/src) | `i01` → `i05` | event loop, backpressure, modules |
| [`advanced/react`](katas/advanced/react/src) | `r01` → `r07` | elements, hooks, lanes, work loop |
| [`advanced/postgres`](katas/advanced/postgres/src) | `p01` → `p08` | wire protocol, MVCC, WAL, indexes, locks |

In each folder, go in order: the katas get harder. Do the basics first, then intermediate, then advanced. The advanced katas come from the articles on [alexandretrotel.org](https://www.alexandretrotel.org).

## How to practice

1. Open the file in `src/`. The top lists the useful APIs, but not where to use them.
2. Replace each `TODO` until the tests pass.
3. Stuck? Read the docs first, then look at the same file in `solutions/`.
4. Do it again from memory a few days later, with `mise run review`. This is how you really learn it.

Turn off AI autocomplete in your editor for this folder.

## License

[MIT](LICENSE)
