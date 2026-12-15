"use client";
import { useEffect, useState } from "react";

export default function RadarNav({ ids }: { ids: { id: string; n: string }[] }) {
  const [on, setOn] = useState(ids[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    ids.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return (
    <nav className="radar-nav" aria-label="Jump to issue">
      {ids.map(({ id, n }, i) => {
        const a = (i / ids.length) * Math.PI * 2 - Math.PI / 2;
        const r = 36;
        return (
          <a key={id} href={`#${id}`} className={on === id ? "on" : ""} style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` }} aria-label={`Issue ${n}`}>
            {n}
          </a>
        );
      })}
    </nav>
  );
}
