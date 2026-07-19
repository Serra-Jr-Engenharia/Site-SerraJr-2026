import { useEffect, useRef } from "react";

export function useReducedMotion(): boolean {
  const prefersReduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReduced.current = mq.matches;

    const onChange = (e: MediaQueryListEvent) => {
      prefersReduced.current = e.matches;
      document.documentElement.classList.toggle("motion-reduce", e.matches);
    };

    document.documentElement.classList.toggle("motion-reduce", mq.matches);
    mq.addEventListener("change", onChange);

    return () => mq.removeEventListener("change", onChange);
  }, []);

  return prefersReduced.current;
}
