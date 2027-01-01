"use client";

import { useEffect, useRef } from "react";

// Reports the whole seconds that really passed. Browsers slow a background tab's timers
// to as little as one a minute, and the problem is always open in another tab, so a clock
// that adds one per tick loses most of the session.
export function useSecondTick(
  onSeconds: (seconds: number) => void,
  active: boolean = true
) {
  const handlerRef = useRef(onSeconds);
  useEffect(() => {
    handlerRef.current = onSeconds;
  });

  useEffect(() => {
    if (!active) return;
    let last = Date.now();

    const tick = () => {
      const seconds = Math.floor((Date.now() - last) / 1000);
      if (seconds < 1) return;
      last += seconds * 1000;
      handlerRef.current(seconds);
    };

    // Four checks a second, so a slightly late one never makes the display skip a number.
    const timer = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [active]);
}
