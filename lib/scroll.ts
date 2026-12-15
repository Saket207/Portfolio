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
