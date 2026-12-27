## 01-basics/react/01-jsx

Put the variable between braces, inside the text of the title.
In JSX, an attribute takes braces when its value is JavaScript. The class is `className`.
A ternary fits well here: one text or the other.
Make sure that the left side of `&&` is a real boolean, not a number.
Use `map` to go from users to `<li>`. The key is the id, not the index.

## 01-basics/react/02-props

The default values are already there. Build the class from two parts with a template string.
`children` is a prop like the others: put it where you want it.
Pass all the props with a spread. `children` is one of them.
A prop can hold JSX. Show it like any other value.

## 01-basics/react/03-use-state

One state for the number, and a function in `onClick`.
`count` does not change during a render. Give a function to `setCount` to start from the last value.
One boolean gives you both: the text of the button, and if you show the children.
The state is the text. The length does not need its own state.

## 01-basics/react/04-immutable-state

Spread the old array in a new one, and add the todo at the end.
`map` over the todos: a new object for the right id, the SAME object for the others.
`filter` already returns a new array.
Two levels, so two spreads: one for the user, one for the address.
Start the state with the prop. A click keeps all the tags except this one.

## 01-basics/react/05-events-forms

Stop the reload first. Then read the form with `new FormData(event.currentTarget)`.
Make a controlled input, and look at `event.key` in `onKeyDown`.
Keep a boolean in the state. For a checkbox, read `checked` and not `value`.
The click goes up to the `<div>`. Stop it in the handler of the button.

## 01-basics/react/06-derive-and-lift

Filter during the render, with both texts in lower case.
Pass the value down. In `onChange`, take the text out of the event before you call the parent.
One state in the parent, given twice with the same setter.
When the `key` of a component changes, React creates a new one with a new state.

## 01-basics/react/07-use-effect

Set the title in an effect. What must be in its dependencies?
Start the interval in an effect with no dependencies, and use the function form of the setter.
Name your listener, so the cleanup can remove the same function.
`connect` returns the function to disconnect: this is exactly what an effect can return.

## 01-basics/react/08-use-ref

Put a ref on the input. In the click, call `focus()` on its current value.
`ref` is a normal prop here: just pass it on.
Keep a boolean in a ref. Check it, change it, then call `onSend`.
Keep the interval id in a ref. Start must not create a second interval, and Stop clears it.

## 01-basics/react/09-fetch-data

Start with the "loading" state. The effect calls `loadUser`, then saves the result.
Give a second function to `then`, or add a `catch`, to save the "error" state.
Create a variable `ignore = false` in the effect. The cleanup sets it to true: check it before you save.
Create the controller INSIDE the effect, and abort it in the cleanup.

## 01-basics/react/10-custom-hooks

One `useState`, and a function that gives the opposite of the last value. Return both in an array.
Read the storage in the function that you give to `useState`. Save in an effect when the value changes.
Keep a copy of the value in a state. An effect updates it after a timer, and the cleanup stops the timer.

## 01-basics/react/11-use-reducer

Use a `switch` on the type. To remove a product, copy the cart without this key.
The buttons only call `dispatch`. If coffee is not in the cart, show 0.

## 01-basics/react/12-context

Create the context with its default value first. Then read it with `useContext`.
Render the context like a component, with a `value`, around the children.
`ThemeProvider` is given. The hook only has to read the context and return it.
The context is `null` when there is no provider: check it, and throw.

## 01-basics/react/13-memo

Wrap the component in one function of React. That is all.
Put the call to `sort` in `useMemo`. What must be in its dependencies?
Create `onSelect` with `useCallback`, and list what it uses.

## 01-basics/react/14-suspense-errors

`use` gives you the user directly. Then show the name.
Put `<Suspense>` around the component that reads the promise, not inside it.
The first method returns the new state. `render` looks at this state to choose what to show.
React has a function for this. Call it outside of any render.

## 01-basics/react/15-actions

`useFormStatus` tells you if the form around it is pending.
`useActionState` needs the action and the first message. Give the new action to the form.
Do the async work inside `startTransition`, then save the number that you receive.
In the form action, change the optimistic value FIRST, then await the server.

## 01-basics/react/16-more-hooks

Call `useId` once, and use it in both places.
`createPortal` takes the JSX, then the DOM node where it goes.
One hook takes exactly these two functions: how to subscribe, and how to read.
Pass the query through `useDeferredValue` before you give it to the list.

## 02-intermediate/react/01-search

Set a timer of 300 ms in the effect, and call `search` in it. The cleanup clears the timer.
Create an `AbortController` in the same effect. The cleanup also aborts it, and you ignore that error.
Handle "idle" first, then "loading". What is left is "done", with or without results.

## 02-intermediate/react/02-pagination

Keep only the page number in the state. Everything else is computed, with `Math.ceil` and `slice`.
Do not fix the state: compute the page as the smaller of the state and `pageCount`.
Two comparisons give you `disabled`: page 1, and the last page.

## 02-intermediate/react/03-form-validation

Start with an empty object, and add a message only when a field is bad.
`aria-invalid` needs a real boolean. Show the alert only if there is an error.
Keep two things: the values, and if the user already submitted. The errors are computed at each render.

## 02-intermediate/react/04-modal

Add the listener to `document` in an effect, and remove it in the cleanup.
In the effect, remember `document.activeElement` BEFORE you move the focus. The cleanup gives it back.
Call the two hooks, create an id for the title, and send everything to `document.body` with a portal.

## 02-intermediate/react/05-compound-tabs

`Tabs` has the state, and gives an object with the value and its setter.
The context is `null` outside of `Tabs`: check it before you return it.
Read the context with your hook. `aria-selected` is a comparison.
Same comparison: return `null` when it is another value.

## 02-intermediate/react/06-query-cache

Look in the Map first. If there is nothing, create the entry and save it before the promise resolves.
In the second function of `then`, delete the key. The entry keeps the first promise.
Read `cache.get(key)` during the render. The effect calls `fetchOnce`, then a reducer forces a new render.

## 02-intermediate/react/07-toasts

Start the timer in an effect that depends on `ms` and `onClose`. The button calls `onClose` too.
Keep the next id in a ref. Create both functions with `useCallback`, and use the function form of the setter.

## 02-intermediate/react/08-undo-redo

Compare with `Object.is` first, and return the same history if nothing changes.
`past.at(-1)` is the value to go back to. For each action, ask: what leaves one list, and what enters the other?
Use `useReducer` with an empty past and future. `canUndo` and `canRedo` are only two lengths to check.

## 03-advanced/react/r01-jsx

Return an object with the four fields. The symbol is the constant at the top of the file.
Check for an object that is not `null` first, then compare its `$$typeof`.
Follow the list in order, one `if` for each case, and call `render` again for the children.

## 03-advanced/react/r02-use-state

Is the action a function? If yes, call it with the state.
`render` puts the index back to 0. `useState` takes the slot at this index, then moves to the next one.
Do not change the state in `setState`: only push. The next `useState` applies the queue, one action after the other.

## 03-advanced/react/r03-use-memo

Compare the lengths first, then use `every` with the index.
Create the object on the first render only, and keep it in the slot.
If there is a slot and the deps are the same, return its value. If not, compute and save both.
A function is a value too: what does `create` return here?

## 03-advanced/react/r04-lanes

A bit is 1 if it is in one set OR in the other.
Keep the bits that are in both. Is something left?
Flip the bits to remove, then keep what is in both.
Combine the number with its opposite, `-lanes`: only the lowest 1 bit stays.
Loop until the set is empty: find the most urgent lane, save it, remove it.

## 03-advanced/react/r05-work-loop

Start at `fiber.child`, and follow `sibling` until `null`.
Two loops, one inside the other: go down while there is a child, then go up while there is no sibling. Stop at the root.

## 03-advanced/react/r06-keys

Make a Set for each list, then three filters.
Compare each new item with the OLD item at the same index.
Save the old index of each key in a Map. Then walk the new keys with `lastPlaced`.

## 03-advanced/react/r07-suspense

Look in the WeakMap. The first time, save "pending" and prepare the two changes with `then`. Then look at the status.
A loop with `try`: if you catch a promise, show the fallback and await it. Any other error is thrown again.
