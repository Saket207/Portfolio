"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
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

export default function StoryMode({ project, onClose, onGo }: { project: Project; onClose: () => void; onGo: (id: string) => void }) {
  const [i, setI] = useState(0);
  const [gl, setGl] = useState(true);
  const wheelLock = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const beats = project.beats;
  const beat = beats[i];
  const last = i === beats.length - 1;
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];

  const go = useCallback((d: number) => setI((x) => Math.max(0, Math.min(beats.length - 1, x + d))), [beats.length]);

  useEffect(() => setI(0), [project.id]);
  useEffect(() => {
    setGl(hasWebGL());
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [go, onClose]);

  const onWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLock.current < 700 || Math.abs(e.deltaY) < 20) return;
    wheelLock.current = now;
    go(e.deltaY > 0 ? 1 : -1);
  };

  return (
    <div className="story" role="dialog" aria-modal="true" aria-label={`Chapter ${project.num}: ${project.chapter}`}>
      <div className="story-top">
        <div className="t">
          <small>ISSUE #207 · CHAPTER {project.num} OF {projects.length}</small>
          {project.name}: &ldquo;{project.chapter}&rdquo;
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {!last && <button className="btn sm" onClick={() => setI(beats.length - 1)}>Skip<span className="skip-long"> to result</span> ⏭</button>}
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
          <StoryStage beat={beat} beatKey={`${project.id}-${i}`} />
        ) : (
          <div className="story-fallback"><img src={project.image.src} alt={project.image.alt} /></div>
        )}

        <div className="story-caption story-anim" key={`c${i}`}>
          <div className="tag">{beat.tag} · PANEL {i + 1}/{beats.length}</div>
          <h3>{beat.title}</h3>
          <p>{beat.caption}</p>
        </div>
        {beat.bubble && (
          <div className="story-bubble story-anim" key={`b${i}`} style={{ animationDelay: ".25s" }}>
            <span className="who">{beat.bubble.who}</span>
            {beat.bubble.text}
          </div>
        )}
        {beat.sfx && <div className="sfx story-sfx" key={`s${i}`}>{beat.sfx}</div>}
        {!last && (
          <div className="story-chip-row chips">
            {project.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
          </div>
        )}
        {last && (
          <div className="story-final story-anim" style={{ animationDelay: ".4s" }}>
            <a className="btn amber sm" href={project.repo} target="_blank" rel="noreferrer"><GitHubIcon className="ic" /> View code on GitHub</a>
            {!project.image.real && <span className="chip" style={{ alignSelf: "center" }}>Screen shown is an illustration</span>}
          </div>
        )}
      </div>

      <div className="story-bottom">
        <div className="story-dots" aria-label="Panels">
          {beats.map((b, k) => (
            <button key={k} className={k === i ? "on" : k < i ? "done" : ""} onClick={() => setI(k)} aria-label={`Panel ${k + 1}: ${b.tag}`} />
          ))}
          <span className="mono" style={{ fontSize: 11, color: "#9aa1b1", marginLeft: 8 }}>SCROLL · SWIPE · ← →</span>
        </div>
        <div className="story-nav">
          <button className="btn sm" onClick={() => go(-1)} disabled={i === 0}>◀ Back</button>
          {!last ? (
            <button className="btn sm teal" onClick={() => go(1)}>Next panel ▶</button>
          ) : (
            <button className="btn sm teal" onClick={() => onGo(next.id)}>Ch. {next.num}: {next.name} ▶</button>
          )}
        </div>
      </div>
    </div>
  );
}
