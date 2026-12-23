// Article: Back to hooks (Refs don't render, Stable references)
// API: Object.is · Array.prototype.every

// Same length, and each dependency is the same with Object.is.
export function sameDeps(a: unknown[], b: unknown[]): boolean {
  throw new Error("TODO");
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
    throw new Error("TODO");
  }

  // Keeps the value while the deps do not change. Slot: { value, deps }.
  useMemo<T>(create: () => T, deps: unknown[]): T {
    throw new Error("TODO");
  }

  // Fits on one line, with useMemo.
  useCallback<F>(fn: F, deps: unknown[]): F {
    throw new Error("TODO");
  }
}
