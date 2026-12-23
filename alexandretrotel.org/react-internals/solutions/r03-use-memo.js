// Article: Back to hooks (Refs don't render, Stable references)
// API: Object.is · Array.prototype.every

// Same length, and each dependency is the same with Object.is.
export function sameDeps(a, b) {
  return a.length === b.length && a.every((dep, i) => Object.is(dep, b[i]));
}

export class MiniReact {
  slots = [];
  index = 0;

  // given
  render(Component) {
    this.index = 0;
    return Component(this);
  }

  // The same { current } object on every render.
  useRef(initial) {
    return (this.slots[this.index++] ??= { current: initial });
  }

  // Keeps the value while the deps do not change. Slot: { value, deps }.
  useMemo(create, deps) {
    const i = this.index++;
    const slot = this.slots[i];
    if (slot && sameDeps(slot.deps, deps)) return slot.value;
    const value = create();
    this.slots[i] = { value, deps };
    return value;
  }

  // Fits on one line, with useMemo.
  useCallback(fn, deps) {
    return this.useMemo(() => fn, deps);
  }
}
