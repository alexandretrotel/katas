// Article: Back to hooks (Refs don't render, Stable references)
// API: Object.is · Array.prototype.every

// Same length, and each dependency is the same with Object.is.
export function sameDeps(a, b) {
  throw new Error("TODO");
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
    throw new Error("TODO");
  }

  // Keeps the value while the deps do not change. Slot: { value, deps }.
  useMemo(create, deps) {
    throw new Error("TODO");
  }

  // Fits on one line, with useMemo.
  useCallback(fn, deps) {
    throw new Error("TODO");
  }
}
