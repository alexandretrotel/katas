// Article: Back to hooks (Hooks are slots, State is a queue)

// setState(5) replaces the state, setState((n) => n + 1) computes it from the last one.
export function basicStateReducer(state, action) {
  return typeof action === "function" ? action(state) : action;
}

export class MiniReact {
  slots = []; // one slot { state, queue } per hook, in the order of the calls
  index = 0; // the slot of the next hook

  // Goes back to the first slot, then calls the component and passes it `this`.
  render(Component) {
    this.index = 0;
    return Component(this);
  }

  // 1. first render: create the slot { state: initial, queue: [] }
  // 2. apply the waiting actions with basicStateReducer, then empty the queue
  // 3. move to the next slot, and return [state, setState]
  // setState does not change the state: it adds the action to the queue.
  useState(initial) {
    const slot = (this.slots[this.index++] ??= { state: initial, queue: [] });
    slot.state = slot.queue.reduce(basicStateReducer, slot.state);
    slot.queue = [];
    return [slot.state, (action) => slot.queue.push(action)];
  }
}
