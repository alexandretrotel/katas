// Article: Back to hooks (Hooks are slots, State is a queue)

type Action<S> = S | ((state: S) => S);
type Slot = { state: any; queue: Action<any>[] }; // any: each hook has its own type

// setState(5) replaces the state, setState((n) => n + 1) computes it from the last one.
export function basicStateReducer<S>(state: S, action: Action<S>): S {
  return typeof action === "function" ? (action as (state: S) => S)(state) : action;
}

export class MiniReact {
  slots: Slot[] = []; // one slot { state, queue } per hook, in the order of the calls
  index = 0; // the slot of the next hook

  // Goes back to the first slot, then calls the component and passes it `this`.
  render<T>(Component: (react: MiniReact) => T): T {
    this.index = 0;
    return Component(this);
  }

  // 1. first render: create the slot { state: initial, queue: [] }
  // 2. apply the waiting actions with basicStateReducer, then empty the queue
  // 3. move to the next slot, and return [state, setState]
  // setState does not change the state: it adds the action to the queue.
  useState<S>(initial: S): [S, (action: Action<S>) => void] {
    const slot = (this.slots[this.index++] ??= { state: initial, queue: [] });
    slot.state = slot.queue.reduce(basicStateReducer, slot.state);
    slot.queue = [];
    return [slot.state, (action) => slot.queue.push(action)];
  }
}
