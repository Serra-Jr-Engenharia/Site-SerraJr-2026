import { useState, useEffect, useCallback, useRef } from "react";

const STORAGE_KEY = "serra-modal-shown";
const INACTIVITY_MS = 90000;

const ACTIVITY_EVENTS: (keyof WindowEventMap)[] = [
  "mousemove",
  "mousedown",
  "keydown",
  "scroll",
  "touchstart",
  "wheel",
];

export function useExitIntent() {
  const [shouldShow, setShouldShow] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => setShouldShow(false), []);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const startTimer = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShouldShow(true);
        sessionStorage.setItem(STORAGE_KEY, "true");
        ACTIVITY_EVENTS.forEach((evt) =>
          window.removeEventListener(evt, startTimer),
        );
      }, INACTIVITY_MS);
    };

    ACTIVITY_EVENTS.forEach((evt) =>
      window.addEventListener(evt, startTimer, { passive: true }),
    );

    startTimer();

    return () => {
      ACTIVITY_EVENTS.forEach((evt) =>
        window.removeEventListener(evt, startTimer),
      );
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { shouldShow, dismiss };
}