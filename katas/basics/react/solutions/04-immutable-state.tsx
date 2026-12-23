// Learn: never change the state directly, always create a new array or object
// API: [...array, item] · map · filter · { ...object, key: value }
import { type ReactNode, useState } from "react";

export type Todo = { id: number; text: string; done: boolean };
export type User = { name: string; address: { city: string; country: string } };

// These three functions return a NEW array.

// Adds the todo at the end.
export function addTodo(todos: readonly Todo[], todo: Todo): Todo[] {
  return [...todos, todo];
}

// Changes `done` for the todo with this id. The other todos stay the same objects.
export function toggleTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
}

// Removes the todo with this id.
export function removeTodo(todos: readonly Todo[], id: number): Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

// Changes the city in the address. Returns a new object.
export function moveTo(user: User, city: string): User {
  return { ...user, address: { ...user.address, city } };
}

// One <button> per tag. A click removes this tag from the list.
export function Tags({ initialTags }: { initialTags: string[] }): ReactNode {
  const [tags, setTags] = useState(initialTags);
  return tags.map((tag) => (
    <button key={tag} onClick={() => setTags(tags.filter((t) => t !== tag))}>
      {tag}
    </button>
  ));
}
