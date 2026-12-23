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
mise run learn
```

The first time, it installs the packages. Then it opens the first kata and runs its tests each time you save. When they all pass, press `n` for the next one.

## Commands

| Command                         | What it does                              |
| ------------------------------- | ----------------------------------------- |
| `mise run learn`                | Open the first kata you have not finished |
| `mise run learn basics/react`   | Only one level or folder                  |
| `mise run learn basics/node/01` | Only one kata                             |
| `mise run typecheck`            | Check the TypeScript types                |
| `mise run format`               | Format all the files, except Rust         |

The katas you finished are in `.progress`. Commit it with your answers.

## Katas

| Folder                                               | Katas | Topics                                               |
| ---------------------------------------------------- | ----- | ---------------------------------------------------- |
| [`basics/node`](katas/basics/node/src)               | 17    | path, fs, streams, crypto, http, workers             |
| [`basics/rust`](katas/basics/rust/src)               | 28    | standard library, threads, channels, locks, Tokio    |
| [`basics/react`](katas/basics/react/src)             | 16    | props, state, effects, context, Suspense, actions    |
| [`intermediate/node`](katas/intermediate/node/src)   | 8     | retry, cache, router, middleware, job queue          |
| [`intermediate/rust`](katas/intermediate/rust/src)   | 8     | newtype, builder, errors, state machine, worker pool |
| [`intermediate/react`](katas/intermediate/react/src) | 8     | search, forms, modal, tabs, query cache, undo        |
| [`advanced/node`](katas/advanced/node/src)           | 5     | event loop, backpressure, modules                    |
| [`advanced/react`](katas/advanced/react/src)         | 7     | elements, hooks, lanes, work loop                    |
| [`advanced/postgres`](katas/advanced/postgres/src)   | 8     | wire protocol, MVCC, WAL, indexes, locks             |

In each folder, go in order: the katas get harder. Do the basics first, then intermediate, then advanced. The advanced katas come from the articles on [alexandretrotel.org](https://www.alexandretrotel.org).

## How to practice

1. Open the file in `src/`. The top lists the useful APIs, but not where to use them.
2. Replace each `TODO` until the tests pass.
3. Stuck? Read the docs first, then look at the same file in `solutions/`.
4. Do it again from memory a few days later. This is how you really learn it.

To empty a kata, commit your answer, then take the first version back:

```bash
git restore --source origin/main katas/basics/node/src/01-path.ts
```

Turn off AI autocomplete in your editor for this folder.

## License

[MIT](LICENSE)
