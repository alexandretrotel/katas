## Components

A function whose name starts with a capital letter, and that returns JSX.

```tsx
function Title() {
  return <h1>Hello</h1>;
}
```

## Props

The attributes arrive in one object. Destructure it.

```tsx
function Price({ amount }: { amount: number }) {
  return <b>{amount} €</b>;
}
<Price amount={12} />;
```

## Expressions in JSX

Braces hold any JavaScript value. Strings and numbers show, `null` and `false` show nothing.

```tsx
<p title={name}>{count + 1}</p>
```

## className

The `class` attribute has another name in JSX.

```tsx
<p className="muted">...</p>
```

## Conditions

`&&` shows something or nothing, `?:` picks one of two. Trap: `0 && ...` shows the 0.

```tsx
{
  items.length > 0 && <List />;
}
{
  isOpen ? <Open /> : <Closed />;
}
```

## Lists and key

`map` gives one element per item. The key must be unique and stable: an ID, not the index.

```tsx
{
  books.map((book) => <li key={book.id}>{book.title}</li>);
}
```

## Default values

Set them when you destructure. They are used only for `undefined`.

```tsx
function Badge({ color = "gray" }) {}
```

## children

What you put between the tags.

```tsx
function Card({ children }: { children: ReactNode }) {
  return <div className="card">{children}</div>;
}
```

## Rest props

Take what you need, and pass the others to the HTML element.

```tsx
function Field({ label, ...rest }: ComponentProps<"input"> & { label: string }) {
  return (
    <label>
      {label}
      <input {...rest} />
    </label>
  );
}
```

## JSX as a prop

JSX is a value: you can give it to any prop, not only `children`.

```tsx
<Layout sidebar={<Menu />} />
```

## useState

A value that survives renders, and the function to change it. Changing it renders again.

```tsx
const [open, setOpen] = useState(false);
```

## setState with a function

Use it when the new value depends on the old one. Several calls in a row then add up.

```tsx
setSize((old) => old * 2);
```

## onClick and onChange

Give the function, do not call it. `onChange` runs at each key press.

```tsx
<button onClick={() => setOpen(true)}>Open</button>
<input value={text} onChange={(event) => setText(event.target.value)} />
```

## Immutable arrays

Never `push` into a state: React compares references, and would see no change.

```tsx
setTags([...tags, "new"]);
setTags(tags.filter((tag) => tag !== "old"));
```

## Immutable objects

Copy, then replace some keys. Copy every level that you change.

```tsx
setUser({ ...user, address: { ...user.address, city: "Lyon" } });
```

## Change one item

`map` returns the same items, except the one you want.

```tsx
setBooks(books.map((book) => (book.id === id ? { ...book, read: true } : book)));
```

## onSubmit

Runs with the button and with Enter. `preventDefault` stops the page from loading again.

```tsx
<form
  onSubmit={(event) => {
    event.preventDefault();
    send();
  }}
/>
```

## FormData

Reads the fields of a form by their `name`, without a state.

```tsx
const data = new FormData(event.currentTarget);
data.get("city"); // a string, a File or null
```

## event.key

The key that was pressed.

```tsx
<input onKeyDown={(event) => event.key === "Escape" && close()} />
```

## event.stopPropagation

Stops the event before it reaches the parents.

```tsx
<button
  onClick={(event) => {
    event.stopPropagation();
    remove();
  }}
/>
```

## checked

A checkbox uses `checked`, not `value`.

```tsx
<input type="checkbox" checked={on} onChange={(event) => setOn(event.target.checked)} />
```

## Computed values

If you can compute it from the props or the state, do not store it: it can never be wrong.

```tsx
const total = cart.reduce((sum, item) => sum + item.price, 0);
```

## Lift the state up

When two components need the same state, put it in their parent. The parent gives the value and a function to change it.

```tsx
<Picker value={city} onChange={setCity} />
<Weather city={city} />
```

## Reset with key

A new key makes React throw the component away and start a new one, with a fresh state.

```tsx
<Editor key={document.id} document={document} />
```

## useEffect

Runs after the render, when a dependency changed. Use it to connect to something outside React.

```tsx
useEffect(() => {
  document.title = title;
}, [title]);
```

## Effect cleanup

The function you return runs before the next effect, and when the component leaves.

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);
```

## useRef

A box `{ current }` that stays the same between renders. Changing it does not render again.

```tsx
const timer = useRef<number | null>(null);
timer.current = 12;
```

## The ref prop

React puts the DOM element in the ref. Read it in an effect or an event, not during the render.

```tsx
const input = useRef<HTMLInputElement>(null);
<input ref={input} />;
input.current?.focus();
```

## Loading, error, data

One state with a status is better than three booleans: it cannot be in two states at once.

```tsx
type State =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "done"; data: User };
```

## Ignore old answers

Answers can arrive in the wrong order. The cleanup marks the old request.

```tsx
useEffect(() => {
  let ignore = false;
  load(id).then((data) => {
    if (!ignore) setData(data);
  });
  return () => {
    ignore = true;
  };
}, [id]);
```

## AbortController

Really stops the old request. `fetch` then rejects with an `AbortError`: do not show it.

```tsx
const controller = new AbortController();
fetch(url, { signal: controller.signal });
return () => controller.abort();
```

## Custom hooks

A function that starts with `use` and calls other hooks. Each component that calls it has its own state.

```tsx
function useOnline() {
  const [online, setOnline] = useState(true);
  return online;
}
```

## Rules of hooks

Call hooks at the top of the component: never in a condition, a loop or an event. React knows them by their order.

## useReducer

All the changes of a state in one function. Good when several values change together.

```tsx
const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "add", by: 2 });
```

## Reducer

Takes the state and an action, returns the NEXT state. It changes nothing else.

```tsx
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add":
      return { ...state, count: state.count + action.by };
  }
}
```

## createContext

A channel for a value. The argument is used when there is no provider above.

```tsx
const Language = createContext<string | null>(null);
```

## Context provider

Gives the value to everything inside. The closest provider wins.

```tsx
<Language value="fr">
  <Page />
</Language>
```

## useContext

Reads the value of the closest provider. A hook around it can throw a clear error.

```tsx
const language = useContext(Language);
if (!language) throw new Error("Put <Language> above");
```

## memo

Skips the render of a component when its props are the same.

```tsx
const Row = memo(function Row({ user }: { user: User }) {
  return <li>{user.name}</li>;
});
```

## useMemo

Keeps a result until a dependency changes.

```tsx
const sorted = useMemo(() => heavySort(items), [items]);
```

## useCallback

Keeps the same function between renders. Useful to give it to a `memo` component.

```tsx
const remove = useCallback((id: number) => dispatch({ id }), []);
```

## use

Reads a promise during the render. The component waits, and the closest `Suspense` shows its fallback. The promise must be the same at each render.

```tsx
const user = use(userPromise);
```

## Suspense

Shows something else while its children wait.

```tsx
<Suspense fallback={<Spinner />}>
  <Profile />
</Suspense>
```

## Error boundary

Catches the errors of the render below it. It must be a class.

```tsx
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <p>Oops</p> : this.props.children;
  }
}
```

## lazy

Loads the code of a component at its first render. It needs a `Suspense` above.

```tsx
const Chart = lazy(() => import("./chart"));
```

## Form actions

`action` takes a function that receives the FormData. React resets the form after it.

```tsx
<form action={async (data) => save(data.get("email"))} />
```

## useActionState

The state of an action: its last result, the action to give to the form, and if it is running.

```tsx
const [message, action, pending] = useActionState(async (previous, data: FormData) => {
  return await subscribe(data);
}, null);
```

## useFormStatus

From `react-dom`. Tells a child of the form if it is being sent. It does not work in the component that renders the form.

```tsx
const { pending } = useFormStatus();
```

## useOptimistic

Shows a result before the server answers. It goes back to the real state at the end of the action.

```tsx
const [shown, addOptimistic] = useOptimistic(comments, (old, text: string) => [...old, text]);
```

## useTransition

Marks an update as not urgent: the page still answers while it runs.

```tsx
const [pending, startTransition] = useTransition();
startTransition(async () => {
  await save();
});
```

## useId

A unique ID, to connect a label and a field.

```tsx
const id = useId();
<label htmlFor={id}>Email</label>
<input id={id} />
```

## createPortal

Renders somewhere else in the page. The events and the context still follow the React tree.

```tsx
createPortal(<Tooltip />, document.body);
```

## useSyncExternalStore

Reads a value that lives outside React. Give a function to subscribe, and one to read. `subscribe` must return the function that stops.

```tsx
const width = useSyncExternalStore(
  (update) => {
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  },
  () => window.innerWidth,
);
```

## useDeferredValue

A copy of a value that can be late. The input stays fast while the slow list follows.

```tsx
const slowQuery = useDeferredValue(query);
```

## Debounce

Wait until the user stops typing: each change cancels the timer before.

```tsx
useEffect(() => {
  const id = setTimeout(() => search(text), 300);
  return () => clearTimeout(id);
}, [text]);
```

## Hook and component

Put the logic in a hook that returns values and functions, and the HTML in the component. You can test and reuse each one.

```tsx
const { page, next, previous } = usePages(items);
```

## aria-invalid

Tells screen readers that a field is wrong. `aria-describedby` points to the message.

```tsx
<input aria-invalid={Boolean(error)} aria-describedby={errorId} />
```

## role="alert"

Its text is read right away when it appears. Keep it for errors.

```tsx
{
  error && <p role="alert">{error}</p>;
}
```

## role="status"

Its text is read when the user has a pause. Good for "Saved".

```tsx
<div role="status">{message}</div>
```

## Accessible modal

`role="dialog"`, `aria-modal="true"`, and a title linked with `aria-labelledby`. Escape closes it.

```tsx
<div role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} />
```

## document.activeElement

The element that has the focus. Save it when you open, and give it the focus back when you close.

```tsx
const before = document.activeElement as HTMLElement | null;
before?.focus();
```

## tabIndex

`-1`: your code can focus it, but the Tab key skips it. `0`: the Tab key stops on it.

```tsx
<div ref={panel} tabIndex={-1} />
```

## Compound components

The parent holds the state in a context, and the small parts read it. The user arranges them freely.

```tsx
<Menu>
  <MenuButton>Open</MenuButton>
  <MenuList>...</MenuList>
</Menu>
```

## Map

Keys of any type. It is not a state: changing it does not render.

```tsx
const cache = new Map<string, Entry>();
cache.get(key);
cache.set(key, entry);
```

## Render again by hand

A reducer that only counts: call it when something outside React has changed.

```tsx
const [, refresh] = useReducer((n: number) => n + 1, 0);
```

## array.at

Reads from the end with a negative index.

```tsx
[1, 2, 3].at(-1); // 3
```

## array.slice

A copy of a part. The first array does not change.

```tsx
[1, 2, 3].slice(1); // [2, 3]
[1, 2, 3].slice(0, -1); // [1, 2]
```

## Past, present, future

The classic state for undo: two lists around the current value. A new change empties the future.

```tsx
type History<T> = { past: T[]; present: T; future: T[] };
```

## React elements

JSX makes simple objects: a type, some props and a key. Nothing is on the page yet.

```tsx
<p id="a">hi</p>
// { type: "p", props: { id: "a", children: "hi" }, key: null, ... }
```

## Symbol.for

The same symbol for the same text, everywhere. JSON cannot hold a symbol, so nobody can fake an element.

```tsx
Symbol.for("app.token") === Symbol.for("app.token"); // true
```

## typeof

The type as a string. Trap: `typeof null` is `"object"`.

```tsx
typeof "a"; // "string"
typeof (() => {}); // "function"
```

## Array.isArray

The safe way to know if it is an array.

```tsx
Array.isArray([]); // true
```

## Hooks are slots

React stores the hooks of a component in a list. Each call reads the next slot, so the order must never change.

## State is a queue

`setState` does not change the state. It adds an action to a queue, and the next render applies them in order.

```tsx
setCount(5); // replace
setCount((n) => n + 1); // compute from the last value: 6
```

## Closures

A function keeps the variables of the place where it was created, even after that function returned.

```tsx
const slot = slots[index];
return () => slot.queue.push(1); // always the same slot
```

## Object.is

Like `===`, but `NaN` equals `NaN`, and `0` is not `-0`. React compares the dependencies with it.

```tsx
Object.is(NaN, NaN); // true
Object.is({}, {}); // false: two objects
```

## array.every

True if the test passes for each item. The second argument is the index.

```tsx
[2, 4].every((n, i) => n > i); // true
```

## Stable references

A new object, array or function at each render is never "the same". Hooks like `useMemo` keep the old one.

## Bit masks

One number holds a set: each bit is one member. React uses them for the lanes, its priorities.

```tsx
const Read = 0b01;
const Write = 0b10;
```

## Binary operators

`|` joins, `&` keeps what is common, `~` flips every bit.

```tsx
0b01 | 0b10; // 0b11
0b11 & 0b10; // 0b10
0b11 & ~0b01; // 0b10
```

## -x and the lowest bit

In two's complement, `-x` keeps only one bit in common with `x`: the 1 that is the most to the right.

```tsx
(0b1100).toString(2); // "1100"
(-0b1100 >>> 0).toString(2); // ends with "...0100"
```

## Fiber

One object per component. It is a tree made of links: `child` is the first child, `sibling` the next one, `return` the parent.

## Walk without recursion

With the links, one `while` loop is enough. It can stop at any fiber and continue later: this is how React can pause.

```tsx
let node: Fiber | null = root;
while (node) node = node.child ?? node.sibling;
```

## Flags that move up

Each fiber collects the flags of its children in `subtreeFlags`. If it is 0, React skips the whole branch.

```tsx
parent.subtreeFlags |= child.flags;
```

## Set

Unique values, and a fast `has`.

```tsx
const seen = new Set(["a", "b"]);
seen.has("a"); // true
```

## Index of each key

A Map from the key to its place avoids a search in the list each time.

```tsx
const places = new Map(keys.map((key, i) => [key, i]));
```

## Why not the index

With `key={index}`, an item added at the start shifts all the others: React believes that each one changed.

## throw a promise

`throw` accepts any value. Suspense uses it: the component stops, and React tries again when the promise is ready.

```tsx
try {
  render();
} catch (thrown) {
  if (thrown instanceof Promise) await thrown;
  else throw thrown;
}
```

## WeakMap

A Map whose keys are objects. When nobody uses the object anymore, its entry goes away.

```tsx
const info = new WeakMap<object, string>();
```

## promise.then

The second function runs on an error.

```tsx
promise.then(
  (value) => {},
  (error) => {},
);
```
