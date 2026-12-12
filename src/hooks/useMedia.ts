import { useEffect, useState } from "react";

export function useMedia(query: string, initial = false) {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? initial : window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

/** True on devices with a precise pointer (mouse / trackpad) where hover effects make sense. */
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
export const useReducedMotionPref = () => useMedia("(prefers-reduced-motion: reduce)");
