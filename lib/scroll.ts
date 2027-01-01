import type Lenis from "lenis";

declare global {
  interface Window { __lenis?: Lenis }
}

/** Smoothly scroll to a y position (uses Lenis when it is running). */
export function scrollToY(y: number, opts: { immediate?: boolean; duration?: number } = {}) {
  const l = typeof window !== "undefined" ? window.__lenis : undefined;
  if (l) l.scrollTo(y, { immediate: opts.immediate, duration: opts.duration ?? 1.1 });
  else window.scrollTo({ top: y, behavior: opts.immediate ? "auto" : "smooth" });
}

export function lockScroll(lock: boolean) {
  const l = window.__lenis;
  if (l) (lock ? l.stop() : l.start());
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

/** Turns a steady scroll position (0..n) into "rest, move, rest": each stop holds for `hold` of the way at both ends. */
export function dwell(x: number, hold: number) {
  const i = Math.floor(x);
  const t = Math.min(1, Math.max(0, (x - i - hold) / (1 - 2 * hold)));
  return i + t * t * (3 - 2 * t);
}
