"use client";
import { useEffect, useState } from "react";

/* Intro: SAKET punches in → blurs away → FITRATT buzzes on in neon → the panel wipes open. ~2.9s, once per visit, tap to skip. */
export default function Loader() {
  const [show, setShow] = useState(true);
  const [out, setOut] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("sk-loaded") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    sessionStorage.setItem("sk-loaded", "1");
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => setOut(true), 2900);
    const t2 = setTimeout(() => { setShow(false); document.documentElement.style.overflow = ""; }, 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); document.documentElement.style.overflow = ""; };
  }, []);

  if (!show) return null;
  const skip = () => { setOut(true); setTimeout(() => { setShow(false); document.documentElement.style.overflow = ""; }, 650); };
  return (
    <div className={`intro ${out ? "out" : ""}`} onClick={skip} aria-hidden="true">
      <div className="intro-stage">
        <div className="intro-saket">
          {"SAKET".split("").map((c, i) => <span key={i} style={{ animationDelay: `${0.12 + i * 0.07}s` }}>{c}</span>)}
        </div>
        <div className="intro-neon">
          <small>a.k.a.</small>
          <div className="intro-fit">
            {"FITRATT".split("").map((c, i) => <span key={i} style={{ animationDelay: `${1.35 + [0, 0.18, 0.06, 0.3, 0.12, 0.24, 0.36][i]}s` }}>{c}</span>)}
          </div>
          <div className="intro-sub">SAKET KUMAR · ISSUE #207</div>
        </div>
      </div>
      <div className="intro-skip">TAP TO SKIP</div>
    </div>
  );
}
