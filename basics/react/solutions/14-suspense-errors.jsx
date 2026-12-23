// API: use(promise) · <Suspense fallback> · error boundary (class, getDerivedStateFromError) · lazy
import { Component, lazy, Suspense, use } from "react";

// Reads the promise with `use`, and shows <p>(name)</p>. No state, no effect.
export function UserName({ userPromise }) {
  const user = use(userPromise);
  return <p>{user.name}</p>;
}

// <UserName />, with <p>Loading</p> while the promise is pending.
export function UserCard({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading</p>}>
      <UserName userPromise={userPromise} />
    </Suspense>
  );
}

// Shows `children`, or `fallback` if one of them throws during render.
// This is the only case where React still needs a class.
export class ErrorBoundary extends Component {
  state = { failed: false };

  // Returns the new state after an error.
  static getDerivedStateFromError(error) {
    return { failed: true };
  }

  // fallback or children, from this.props.
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// `load` is like () => import("./Chart.jsx"): a promise of { default: Component }.
// Returns a component that downloads its code only on the first render.
export function lazyComponent(load) {
  return lazy(load);
}
