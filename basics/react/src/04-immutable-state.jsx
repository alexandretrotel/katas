// Learn: never change the state directly, always create a new array or object
// API: [...array, item] · map · filter · { ...object, key: value }
import { useState } from "react";

// A todo is { id, text, done }. These three functions return a NEW array.

// Adds the todo at the end.
export function addTodo(todos, todo) {
  throw new Error("TODO");
}

// Changes `done` for the todo with this id. The other todos stay the same objects.
export function toggleTodo(todos, id) {
  throw new Error("TODO");
}

// Removes the todo with this id.
export function removeTodo(todos, id) {
  throw new Error("TODO");
}

// Changes the city in { name, address: { city, country } }. Returns a new object.
export function moveTo(user, city) {
  throw new Error("TODO");
}

// One <button> per tag. A click removes this tag from the list.
export function Tags({ initialTags }) {
  throw new Error("TODO");
}
