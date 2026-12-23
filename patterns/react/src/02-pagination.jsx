// Learn: keep only the page number in the state, and compute the rest · a hook with the logic, a component with the HTML
import { useState } from "react";

// Returns { page, pageCount, visible, next, previous }:
//   page       starts at 1
//   pageCount  at least 1, even with no items
//   visible    the items of this page
//   next() and previous() stop at the last and the first page
// If `items` becomes shorter, page must not be more than pageCount.
export function usePagination(items, size) {
  throw new Error("TODO");
}

// <button>Previous</button>, <span>1/3</span>, <button>Next</button>.
// The buttons call onPrevious and onNext. Disable them on the first and the last page.
export function Pager({ page, pageCount, onPrevious, onNext }) {
  throw new Error("TODO");
}
