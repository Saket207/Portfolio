"use client";
import { useEffect, useState } from "react";

const lines = [
  "Compiling neurons…",
  "Training NeuroSense…",
  "Deploying smart contracts…",
  "Resolving 150+ LeetCode problems…",
  "Inking Issue #207…",
];

export default function Loader() {
  const [show, setShow] = useState(true);
  const [done, setDone] = useState(false);
  const [i, setI] = useState(0);
  const [pct, setPct] = useState(8);

  useEffect(() => {
    if (sessionStorage.getItem("sk-loaded") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    const t1 = setInterval(() => setI((x) => (x + 1) % lines.length), 380);
    const t2 = setInterval(() => setPct((p) => Math.min(100, p + 9 + Math.random() * 12)), 120);
    const finish = () => {
      setPct(100);
      setTimeout(() => setDone(true), 250);
      setTimeout(() => setShow(false), 800);
      sessionStorage.setItem("sk-loaded", "1");
    };
    const t3 = setTimeout(finish, 1700);
    return () => { clearInterval(t1); clearInterval(t2); clearTimeout(t3); };
  }, []);

  if (!show) return null;
  return (
    <div className={`loader ${done ? "done" : ""}`} aria-hidden="true">
      <div className="loader-inner">
        <div className="cube-wrap">
          <div className="cube">
            <div>SK</div><div>#207</div><div>SK</div><div>AI</div><div>⚡</div><div>SK</div>
          </div>
        </div>
        <div className="loader-line">&gt; {lines[i]}</div>
        <div className="loader-bar"><i style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
}
