import { useEffect } from "react";

export function useHashFocus(hash: string, delay = 300) {
  useEffect(() => {
    if (window.location.hash !== hash) return;

    const timer = setTimeout(() => {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        el.focus({ preventScroll: true });
        if (!el.getAttribute("tabindex")) {
          el.setAttribute("tabindex", "-1");
          el.addEventListener(
            "blur",
            () => el.removeAttribute("tabindex"),
            { once: true },
          );
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [hash, delay]);
}
