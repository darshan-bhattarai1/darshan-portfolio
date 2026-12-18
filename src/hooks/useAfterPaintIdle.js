import { useEffect, useState } from "react";

export default function useAfterPaintIdle() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setMotionAllowed(!preference.matches);

    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed) return undefined;

    let active = true;
    let firstFrame = 0;
    let secondFrame = 0;
    let idleCallback = null;
    let timeout = 0;
    const activate = () => {
      if (active) setReady(true);
    };

    const scheduleIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleCallback = window.requestIdleCallback(activate, { timeout: 2000 });
      } else if (document.readyState === "complete") {
        timeout = window.setTimeout(activate, 0);
      } else {
        window.addEventListener("load", activate, { once: true });
      }
    };

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(scheduleIdle);
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      if (idleCallback !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleCallback);
      }
      window.clearTimeout(timeout);
      window.removeEventListener("load", activate);
    };
  }, [motionAllowed]);

  return motionAllowed && ready;
}
