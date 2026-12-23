// Learn: components · props · {expressions} · className · conditions with && and ?: · lists with map and key

// <Greeting name="Ann" /> → <h1>Hello, Ann!</h1>
export function Greeting({ name }) {
  throw new Error("TODO");
}

// <Avatar user={{ name: "Ann", photo: "/ann.png" }} />
// → <img className="avatar" src="/ann.png" alt="Ann" />
export function Avatar({ user }) {
  throw new Error("TODO");
}

// Shows "Online" or "Offline" in a <span>.
export function Status({ online }) {
  throw new Error("TODO");
}

// <p>3 messages</p>, or nothing at all when count is 0.
// Trap: {count && <p />} shows a "0" on the page.
export function Inbox({ count }) {
  throw new Error("TODO");
}

// A <ul> with one <li> per user: [{ id: 1, name: "Ann" }, ...]. Do not forget the key.
export function UserList({ users }) {
  throw new Error("TODO");
}
