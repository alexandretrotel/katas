// Article: Back to hooks (Refs don't render, Stable references)
// API: Object.is · Array.prototype.every

// Same length, and each dependency is the same with Object.is.
export function sameDeps(a: unknown[], b: unknown[]): boolean {
  return a.length === b.length && a.every((dep, i) => Object.is(dep, b[i]));
}

export class MiniReact {
  slots: any[] = []; // any: each hook has its own type
  index = 0;

  // given
  render<T>(Component: (react: MiniReact) => T): T {
    this.index = 0;
    return Component(this);
  }

  // The same { current } object on every render.
  useRef<T>(initial: T): { current: T } {
    return (this.slots[this.index++] ??= { current: initial });
  }

  // Keeps the value while the deps do not change. Slot: { value, deps }.
  useMemo<T>(create: () => T, deps: unknown[]): T {
    const i = this.index++;
    const slot = this.slots[i];
    if (slot && sameDeps(slot.deps, deps)) return slot.value;
    const value = create();
    this.slots[i] = { value, deps };
    return value;
  }

  // Fits on one line, with useMemo.
  useCallback<F>(fn: F, deps: unknown[]): F {
    return this.useMemo(() => fn, deps);
  }
}
