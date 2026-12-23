// Learn: default values · children · ...rest · passing JSX as a prop

// <Badge /> → <span class="badge info">New</span>
// `color` is "info" by default, `text` is "New" by default.
export function Badge({ color = "info", text = "New" }) {
  return <span className={`badge ${color}`}>{text}</span>;
}

// <Card title="Hi"><p>Text</p></Card>
// → <section><h2>Hi</h2><p>Text</p></section>
export function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

// A <button className="button"> that accepts every normal button prop
// (onClick, disabled, type...) and its children.
export function Button(props) {
  return <button {...props} className="button" />;
}

// Two "slots": <Layout menu={<Menu />}>content</Layout>
// → <div><nav>(menu)</nav><main>(children)</main></div>
export function Layout({ menu, children }) {
  return (
    <div>
      <nav>{menu}</nav>
      <main>{children}</main>
    </div>
  );
}
