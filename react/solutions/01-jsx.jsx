// Learn: components · props · {expressions} · className · conditions with && and ?: · lists with map and key

// <Greeting name="Ann" /> → <h1>Hello, Ann!</h1>
export function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// <Avatar user={{ name: "Ann", photo: "/ann.png" }} />
// → <img className="avatar" src="/ann.png" alt="Ann" />
export function Avatar({ user }) {
  return <img className="avatar" src={user.photo} alt={user.name} />;
}

// Shows "Online" or "Offline" in a <span>.
export function Status({ online }) {
  return <span>{online ? "Online" : "Offline"}</span>;
}

// <p>3 messages</p>, or nothing at all when count is 0.
// Trap: {count && <p />} shows a "0" on the page.
export function Inbox({ count }) {
  return count > 0 ? <p>{count} messages</p> : null;
}

// A <ul> with one <li> per user: [{ id: 1, name: "Ann" }, ...]. Do not forget the key.
export function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
