// Learn: never change the state directly, always create a new array or object
// API: [...array, item] · map · filter · { ...object, key: value }
import { useState } from "react";

// A todo is { id, text, done }. These three functions return a NEW array.

// Adds the todo at the end.
export function addTodo(todos, todo) {
  return [...todos, todo];
}

// Changes `done` for the todo with this id. The other todos stay the same objects.
export function toggleTodo(todos, id) {
  return todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
}

// Removes the todo with this id.
export function removeTodo(todos, id) {
  return todos.filter((todo) => todo.id !== id);
}

// Changes the city in { name, address: { city, country } }. Returns a new object.
export function moveTo(user, city) {
  return { ...user, address: { ...user.address, city } };
}

// One <button> per tag. A click removes this tag from the list.
export function Tags({ initialTags }) {
  const [tags, setTags] = useState(initialTags);
  return tags.map((tag) => (
    <button key={tag} onClick={() => setTags(tags.filter((t) => t !== tag))}>
      {tag}
    </button>
  ));
}
