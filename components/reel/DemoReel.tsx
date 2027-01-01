"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { liveLabel, projects, reel } from "@/data/projects";
import { GitHubIcon } from "../Icons";
import Reveal from "../Reveal";

const TVScene = dynamic(() => import("./TVScene"), { ssr: false });

export default function DemoReel() {
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const [near, setNear] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const clip = reel[i];
  const live = projects.find((p) => p.id === clip.id)?.live;
  const go = (d: number) => setI((x) => (x + d + reel.length) % reel.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: "900px 0px" });
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "60px 0px" });
    pre.observe(el);
    io.observe(el);
    return () => { io.disconnect(); pre.disconnect(); };
  }, []);

  return (
    <section className="reel section-pad bg-grid" id="reel" aria-label="Demo reel">
      <div className="container">
        <Reveal>
          <span className="kicker">DEMO REEL</span>
          <h2 className="section-title">SEE IT <span style={{ color: "var(--coral)" }}>RUN</span></h2>
          <p className="section-sub">Real clips from my project demos, trimmed to the good part. Turn the dials or swipe to change channel, tap the screen to watch it big, or open the full demo with voice.</p>
        </Reveal>
        <div className="reel-grid" style={{ marginTop: 30 }}>
          <div className="panel reel-card">
            <span className="chip" style={{ background: "var(--amber)" }}>{clip.tag}</span>
            <h3>{clip.title}</h3>
            <p style={{ margin: 0 }}>{clip.text}</p>
            <div className="reel-controls">
              <button className="reel-arrow" onClick={() => go(-1)} aria-label="Previous clip">◀</button>
              <span className="reel-count">CLIP {i + 1} / {reel.length}</span>
              <button className="reel-arrow" onClick={() => go(1)} aria-label="Next clip">▶</button>
            </div>
            <div className="reel-controls">
              <button className="btn sm teal" onClick={() => setFull(true)}>▶ Watch full screen</button>
              {live && <a className="btn sm amber" href={live.url} target="_blank" rel="noreferrer">{liveLabel[live.kind]} ↗</a>}
              <a className="btn sm" href={clip.repo} target="_blank" rel="noreferrer"><GitHubIcon className="ic" /> Code</a>
              {clip.full && (
                <a className="btn sm coral" href={clip.full} target="_blank" rel="noreferrer">🎧 Full demo with voice</a>
              )}
            </div>
          </div>
          <div
            className="tv-stage"
            ref={ref}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current == null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            {mounted ? (
              <TVScene running={near} src={clip.src} channel={i} onScreen={() => setFull(true)} onPrev={() => go(-1)} onNext={() => go(1)} />
            ) : (
              <img className="tv-fallback" src={clip.poster} alt={clip.title} />
            )}
          </div>
        </div>
      </div>
      {full && (
        <div data-lenis-prevent className="modal" onClick={() => setFull(false)} role="dialog" aria-label={clip.title}>
          <button className="btn sm coral modal-close" onClick={() => setFull(false)} aria-label="Close">✕</button>
          <video poster={clip.poster} autoPlay loop muted playsInline controls onClick={(e) => e.stopPropagation()}>
            <source src={clip.src} type="video/mp4" />
            <source src={clip.src.replace(".mp4", ".webm")} type="video/webm" />
          </video>
        </div>
      )}
    </section>
  );
}
