import { useSyncExternalStore } from "react";

const query = window.matchMedia("(max-width: 900px)");

function subscribe(update: () => void) {
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export const useNarrow = () => useSyncExternalStore(subscribe, () => query.matches);
