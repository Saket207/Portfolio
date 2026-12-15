"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Buttery smooth wheel scrolling (touch keeps native momentum, which is already smooth on phones). */
export default function SmoothScroll() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true, syncTouch: false });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    // Same-page anchor links glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || !a.hash || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || url.hash.startsWith("#story-")) return;
      const el = document.querySelector(url.hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { duration: 1.4 });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("click", onClick, true); lenis.destroy(); window.__lenis = undefined; };
  }, []);

  useEffect(() => {
    // New page: start at the top (or at the hash target).
    const l = window.__lenis;
    if (!l) return;
    l.resize();
    if (location.hash && !location.hash.startsWith("#story-")) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => l.scrollTo(el as HTMLElement, { immediate: true }), 50);
    }
  }, [path]);

  return null;
}
