// Learn: default values · children · ...rest · passing JSX as a prop

// <Badge /> → <span class="badge info">New</span>
// `color` is "info" by default, `text` is "New" by default.
export function Badge({ color = "info", text = "New" }) {
  throw new Error("TODO");
}

// <Card title="Hi"><p>Text</p></Card>
// → <section><h2>Hi</h2><p>Text</p></section>
export function Card({ title, children }) {
  throw new Error("TODO");
}

// A <button className="button"> that accepts every normal button prop
// (onClick, disabled, type...) and its children.
export function Button(props) {
  throw new Error("TODO");
}

// Two "slots": <Layout menu={<Menu />}>content</Layout>
// → <div><nav>(menu)</nav><main>(children)</main></div>
export function Layout({ menu, children }) {
  throw new Error("TODO");
}
