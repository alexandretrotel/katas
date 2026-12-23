// Learn: keep only the page number in the state, and compute the rest · a hook with the logic, a component with the HTML
import { useState } from "react";

// Returns { page, pageCount, visible, next, previous }:
//   page       starts at 1
//   pageCount  at least 1, even with no items
//   visible    the items of this page
//   next() and previous() stop at the last and the first page
// If `items` becomes shorter, page must not be more than pageCount.
export function usePagination(items, size) {
  const [wanted, setWanted] = useState(1);
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  const page = Math.min(wanted, pageCount);
  return {
    page,
    pageCount,
    visible: items.slice((page - 1) * size, page * size),
    next: () => setWanted(Math.min(page + 1, pageCount)),
    previous: () => setWanted(Math.max(page - 1, 1)),
  };
}

// <button>Previous</button>, <span>1/3</span>, <button>Next</button>.
// The buttons call onPrevious and onNext. Disable them on the first and the last page.
export function Pager({ page, pageCount, onPrevious, onNext }) {
  return (
    <>
      <button disabled={page === 1} onClick={onPrevious}>
        Previous
      </button>
      <span>
        {page}/{pageCount}
      </span>
      <button disabled={page === pageCount} onClick={onNext}>
        Next
      </button>
    </>
  );
}
