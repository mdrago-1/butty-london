import { useEffect, useRef } from "react";

function isVisible() {
  return typeof document === "undefined" || document.visibilityState === "visible";
}

/** Run `refresh` on mount, when the tab is focused, and on a slow interval while visible. */
export function useVisibleRefresh(
  refresh: () => void | Promise<void>,
  intervalMs: number,
  enabled = true,
) {
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;

  useEffect(() => {
    if (!enabled) return;
    const run = () => {
      if (!isVisible()) return;
      void refreshRef.current();
    };
    run();
    const timer = window.setInterval(run, intervalMs);
    const onFocus = () => run();
    document.addEventListener("visibilitychange", onFocus);
    window.addEventListener("focus", onFocus);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("focus", onFocus);
    };
  }, [intervalMs, enabled]);
}
