// Learn: components · props · {expressions} · className · conditions with && and ?: · lists with map and key
import type { ReactNode } from "react";

// <Greeting name="Ann" /> → <h1>Hello, Ann!</h1>
export function Greeting({ name }: { name: string }): ReactNode {
  throw new Error("TODO");
}

// <Avatar user={{ name: "Ann", photo: "/ann.png" }} />
// → <img className="avatar" src="/ann.png" alt="Ann" />
export function Avatar({ user }: { user: { name: string; photo: string } }): ReactNode {
  throw new Error("TODO");
}

// Shows "Online" or "Offline" in a <span>.
export function Status({ online }: { online: boolean }): ReactNode {
  throw new Error("TODO");
}

// <p>3 messages</p>, or nothing at all when count is 0.
// Trap: {count && <p />} shows a "0" on the page.
export function Inbox({ count }: { count: number }): ReactNode {
  throw new Error("TODO");
}

// A <ul> with one <li> per user: [{ id: 1, name: "Ann" }, ...]. Do not forget the key.
export function UserList({ users }: { users: { id: number; name: string }[] }): ReactNode {
  throw new Error("TODO");
}
