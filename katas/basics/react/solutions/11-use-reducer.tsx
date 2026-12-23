// API: useReducer(reducer, initialState) · dispatch(action) · switch
import { type ReactNode, useReducer } from "react";

// { coffee: 2, tea: 1 }: a quantity for each product.
export type Cart = Record<string, number>;
export type CartAction = { type: "add" | "remove"; product: string } | { type: "clear" };

// Pure function, returns a NEW cart:
//   { type: "add", product }    → quantity + 1 (starts at 1)
//   { type: "remove", product } → the product is not in the cart anymore
//   { type: "clear" }           → {}
//   any other type              → throw an Error
export function cartReducer(cart: Cart, action: CartAction): Cart {
  switch (action.type) {
    case "add":
      return { ...cart, [action.product]: (cart[action.product] ?? 0) + 1 };
    case "remove": {
      const { [action.product]: _, ...rest } = cart;
      return rest;
    }
    case "clear":
      return {};
    default:
      throw new Error(`Unknown action: ${JSON.stringify(action)}`);
  }
}

// Uses cartReducer, with an empty cart at the start.
//   <button>Add coffee</button>, <button>Clear</button>,
//   and a <p> with the number of coffees (0 if there is none)
export function Cart(): ReactNode {
  const [cart, dispatch] = useReducer(cartReducer, {});
  return (
    <>
      <button onClick={() => dispatch({ type: "add", product: "coffee" })}>Add coffee</button>
      <button onClick={() => dispatch({ type: "clear" })}>Clear</button>
      <p>{cart.coffee ?? 0}</p>
    </>
  );
}
