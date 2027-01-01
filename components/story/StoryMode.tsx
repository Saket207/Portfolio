"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { liveLabel, projects, type Project } from "@/data/projects";
import { narration } from "@/data/narration";
import { lockScroll } from "@/lib/scroll";
import { GitHubIcon } from "../Icons";

const StoryStage = dynamic(() => import("./StoryStage"), {
  ssr: false,
  loading: () => <div className="story-fallback mono" style={{ color: "#9aa1b1" }}>Inking the panel…</div>,
});

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const words = (s: string) => s.split(/\s+/).length;
/** Seconds each subtitle line stays before the next one, at an easy reading pace. */
const lineTime = (s: string) => Math.max(2.6, words(s) / 3.1 + 0.8);
const NEXT_CHAPTER_IN = 6;

export default function StoryMode({ project, onClose, onGo }: { project: Project; onClose: () => void; onGo: (id: string) => void }) {
  const [i, setI] = useState(0);
  const [gl, setGl] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const wheelLock = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const beats = project.beats;
  const beat = beats[i];
  const narr = narration[project.id]?.[i];
  const lines = narr?.lines ?? [beat.caption];
  const last = i === beats.length - 1;
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];

  // timeline of this panel: when each subtitle line appears, and how long the panel lasts
  const timeline = useMemo(() => {
    const starts: number[] = [];
    let t = 0.9;
    lines.forEach((l) => { starts.push(t); t += lineTime(l); });
    return { starts, total: t + 0.6 };
  }, [lines]);
  const total = last ? timeline.total + NEXT_CHAPTER_IN : timeline.total;

  const go = useCallback((d: number) => {
    setI((x) => Math.max(0, Math.min(beats.length - 1, x + d)));
    setElapsed(0);
  }, [beats.length]);
  const jump = (k: number) => { setI(k); setElapsed(0); };

  useEffect(() => { setI(0); setElapsed(0); }, [project.id]);

  // the auto-play clock
  useEffect(() => {
    if (!playing) return;
    // 10 updates a second is plenty for subtitles and the progress bar, and keeps the 3D at full frame rate.
    let prev = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      setElapsed((e) => e + Math.min(1, (now - prev) / 1000));
      prev = now;
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (elapsed < total) return;
    if (!last) go(1);
    else onGo(next.id);
  }, [elapsed, total, last, go, onGo, next.id]);

  useEffect(() => {
    setGl(hasWebGL());
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
    };
    window.addEventListener("keydown", onKey);
    return () => { lockScroll(false); window.removeEventListener("keydown", onKey); };
  }, [go, onClose]);

  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLock.current < 700 || Math.abs(e.deltaY) < 20) return;
    wheelLock.current = now;
    go(e.deltaY > 0 ? 1 : -1);
  };

  const shown = timeline.starts.filter((s) => elapsed >= s).length;
  const countdown = last ? Math.max(0, Math.ceil(total - elapsed)) : 0;
  const inCountdown = last && elapsed >= timeline.total;
  const progress = Math.min(1, elapsed / total);

  return (
    <div className="story" role="dialog" aria-modal="true" aria-label={`Chapter ${project.num}: ${project.chapter}`} data-lenis-prevent>
      <div className="story-top">
        <div className="t">
          <small>ISSUE #207 · CHAPTER {project.num} OF {projects.length}<span className="skip-long"> · AUTO-PLAY</span></small>
          {project.name}: &ldquo;{project.chapter}&rdquo;
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {!last && <button className="btn sm" onClick={() => jump(beats.length - 1)}>Skip<span className="skip-long"> to result</span> ⏭</button>}
          <button className="btn sm coral" onClick={onClose} aria-label="Close story">✕</button>
        </div>
      </div>

      <div
        className="story-stage"
        onWheel={onWheel}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        {gl ? (
          <StoryStage beat={beat} beatKey={`${project.id}-${i}`} narr={narr} />
        ) : (
          <div className="story-fallback"><img src={project.image.src} alt={project.image.alt} /></div>
        )}

        <div className="story-caption story-anim" key={`c${project.id}${i}`}>
          <div className="tag">{beat.tag} · PANEL {i + 1}/{beats.length}</div>
          <h3>{beat.title}</h3>
        </div>
        {beat.bubble && elapsed > 1.2 && (
          <div className="story-bubble story-anim" key={`b${project.id}${i}`}>
            <span className="who">{beat.bubble.who}</span>
            {beat.bubble.text}
          </div>
        )}
        {beat.sfx && <div className="sfx story-sfx" key={`s${project.id}${i}`}>{beat.sfx}</div>}

        <div className="story-subs" aria-live="polite">
          {lines.map((l, k) => (
            <p key={`${project.id}${i}${k}`} className={k < shown ? (k === shown - 1 ? "on" : "past") : "wait"}>{l}</p>
          ))}
        </div>

        {inCountdown && (
          <div className="story-next story-anim">
            <span className="mono">NEXT CHAPTER IN {countdown}…</span>
            <b>Ch. {next.num}: {next.name}</b>
            <span className="mono" style={{ opacity: .8 }}>&ldquo;{next.chapter}&rdquo;</span>
          </div>
        )}
      </div>

      <div className="story-bottom">
        <div className="story-dots" aria-label="Panels">
          {beats.map((b, k) => (
            <button key={k} className={k === i ? "on" : k < i ? "done" : ""} onClick={() => jump(k)} aria-label={`Panel ${k + 1}: ${b.tag}`}>
              {k === i && <i style={{ width: `${progress * 100}%` }} />}
            </button>
          ))}
        </div>
        <div className="story-nav">
          <button className="btn sm" onClick={() => go(-1)} disabled={i === 0} aria-label="Previous panel">◀</button>
          <button className="btn sm amber" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"}>{playing ? "❚❚ Pause" : "▶ Play"}</button>
          {!last ? (
            <button className="btn sm" onClick={() => go(1)} aria-label="Next panel">▶</button>
          ) : (
            <>
              {project.live && <a className="btn sm teal" href={project.live.url} target="_blank" rel="noreferrer">{liveLabel[project.live.kind]} ↗</a>}
              <a className={`btn sm ${project.live ? "" : "teal"}`} href={project.repo} target="_blank" rel="noreferrer"><GitHubIcon /> Code</a>
              <button className="btn sm" onClick={() => onGo(next.id)}>Ch. {next.num} ▶</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
