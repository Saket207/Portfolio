"use client";
import { useEffect, useState } from "react";

/** Type "fitratt" anywhere (or tap the SK logo 5 times) to reveal the secret identity. */
export default function EasterEgg() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let buf = "";
    const fire = () => {
      setOn(true);
      document.body.classList.add("gamer");
      setTimeout(() => document.body.classList.remove("gamer"), 1400);
      setTimeout(() => setOn(false), 2600);
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-7);
      if (buf === "fitratt") fire();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("fitratt", fire);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("fitratt", fire);
    };
  }, []);
  if (!on) return null;
  return (
    <div className="egg" role="status" aria-live="polite">
      <div className="burst">
        <div>
          SECRET IDENTITY REVEALED!
          <small>Saket Kumar = FITRATT · GG WP</small>
        </div>
      </div>
    </div>
  );
}
