// API: useReducer(reducer, initialState) · dispatch(action) · switch
import { useReducer } from "react";

// The cart is { coffee: 2, tea: 1 }: a quantity for each product.
// Pure function, returns a NEW cart:
//   { type: "add", product }    → quantity + 1 (starts at 1)
//   { type: "remove", product } → the product is not in the cart anymore
//   { type: "clear" }           → {}
//   any other type              → throw an Error
export function cartReducer(cart, action) {
  throw new Error("TODO");
}

// Uses cartReducer, with an empty cart at the start.
//   <button>Add coffee</button>, <button>Clear</button>,
//   and a <p> with the number of coffees (0 if there is none)
export function Cart() {
  throw new Error("TODO");
}
