"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import StatusChip from "../StatusChip";
import type { HeroInput } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const bubbles: [string, string, string][] = [
  ["BUILD.", "SHIP.", "WIN."],
  ["TAP", "AGAIN!", "⚡"],
  ["PATENT", "PUBLISHED", "✓"],
  ["1st", "PRIZE", "WIN!"],
  ["13", "PROJECTS", "SHIPPED"],
  ["AKA", "FITRATT", "GG!"],
];
const words = ["POW!", "ZAP!", "BOOM!", "WHAM!", "KA-POW!", "BZZT!", "SHIP IT!"];

export default function HeroArt() {
  const box = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const input = useRef<HeroInput>({ x: 0, y: 0, active: false, tapAt: -1e9, tapX: 0, tapY: 0 });
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const [light, setLight] = useState(false);
  const [b, setB] = useState(0);
  const [pops, setPops] = useState<{ id: number; x: number; y: number; w: string }[]>([]);
  const raf = useRef(0);
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c = document.createElement("canvas");
    const gl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    if (reduce || !gl) return;
    setLight(window.matchMedia("(max-width: 860px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    // Load the 3D after the page has painted, so the first screen appears instantly.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const start = () => setReady(true);
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1200 }); else setTimeout(start, 400);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { rootMargin: "50px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Smooth photo tilt (one rAF loop, transform-only so it stays on the GPU).
  useEffect(() => {
    const loop = () => {
      const t = tilt.current;
      t.x += (t.tx - t.x) * 0.1;
      t.y += (t.ty - t.y) * 0.1;
      if (photo.current) photo.current.style.transform = `translateX(-50%) perspective(900px) rotateY(${t.x * 9}deg) rotateX(${t.y * 6}deg)`;
      raf.current = requestAnimationFrame(loop);
    };
    if (running) raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [running]);

  const toLocal = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { nx: ((e.clientX - r.left) / r.width) * 2 - 1, ny: -(((e.clientY - r.top) / r.height) * 2 - 1), px: e.clientX - r.left, py: e.clientY - r.top };
  };

  const onMove = useCallback((e: React.PointerEvent) => {
    const { nx, ny } = toLocal(e);
    input.current.x = nx; input.current.y = ny; input.current.active = true;
    tilt.current.tx = nx; tilt.current.ty = ny;
  }, []);
  const onLeave = useCallback(() => {
    input.current.active = false;
    tilt.current.tx = 0; tilt.current.ty = 0;
  }, []);
  const onDown = useCallback((e: React.PointerEvent) => {
    const { nx, ny, px, py } = toLocal(e);
    Object.assign(input.current, { tapAt: performance.now(), tapX: nx, tapY: ny, x: nx, y: ny, active: e.pointerType === "mouse" });
    setB((x) => (x + 1) % bubbles.length);
    const id = Date.now() + Math.random();
    setPops((p) => [...p.slice(-3), { id, x: px, y: py, w: words[Math.floor(Math.random() * words.length)] }]);
    setTimeout(() => setPops((p) => p.filter((q) => q.id !== id)), 900);
    photo.current?.animate([{ scale: "1" }, { scale: "1.06 0.95" }, { scale: "0.97 1.04" }, { scale: "1" }], { duration: 450, easing: "cubic-bezier(.2,1.4,.4,1)" });
  }, []);

  const [l1, l2, l3] = bubbles[b];
  return (
    <div className="hero-right" ref={box} onPointerMove={onMove} onPointerLeave={onLeave} onPointerDown={onDown}>
      <div className="hero-art">
        {!ready && (
          <>
            <div className="rays" />
            <div className="hero-burst"><div className="b1 burst" /><div className="b2 burst" /></div>
          </>
        )}
        {ready && <div className="hero-canvas"><HeroScene input={input} running={running} light={light} /></div>}
        <img ref={photo} className="hero-photo" src="/img/hero/saket.webp" alt="Saket Kumar" width={900} height={989} fetchPriority="high" draggable={false} />
        {pops.map((p) => (
          <span key={p.id} className="sfx hero-pop" style={{ left: p.x, top: p.y }}>{p.w}</span>
        ))}
      </div>
      <div className="sfx hero-zap">ZAP!</div>
      <div className="speech hero-speech" key={b}>
        <div>{l1}<br />{l2}<br /><span className="w">{l3}</span></div>
      </div>
      <div className="hero-sticker burst">13<br />PROJECTS<br />SHIPPED</div>
      <div className="hero-hint">{ready ? <>TAP<span className="hover-word"> / HOVER</span> ME ✦</> : ""}</div>
      <StatusChip />
    </div>
  );
}
