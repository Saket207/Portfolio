"use client";
import { useEffect, useRef } from "react";
import { assignments, type Assignment } from "@/data/assignments";
import { GitHubIcon } from "./Icons";
import Reveal from "./Reveal";

/** A muted clip that only plays while it is on screen. */
function Clip({ a }: { a: Assignment }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} poster={`/reel/${a.clip}.jpg`} muted loop playsInline preload="none" aria-label={`Short clip of ${a.name}`}>
      <source src={`/reel/${a.clip}.mp4`} type="video/mp4" />
      <source src={`/reel/${a.clip}.webm`} type="video/webm" />
    </video>
  );
}

export default function Assignments() {
  return (
    <section className="assign section-pad halftone-dark" id="assignments" aria-label="Internship assignments">
      <div className="container">
        <Reveal>
          <span className="kicker">SIDE MISSIONS</span>
          <h2 className="section-title">INTERNSHIP<br /><span style={{ color: "var(--amber)" }}>ASSIGNMENTS</span></h2>
          <p className="section-sub">Take-home tasks I did while applying for internships. They are separate from my own projects above. Each one has the brief I was given, what I built, and a link to try it.</p>
        </Reveal>
        <div className="assign-grid">
          {assignments.map((a, i) => (
            <Reveal key={a.id} as="article" className="panel assign-card" delay={i * 90}>
              <a className="assign-screen" href={a.live.url} target="_blank" rel="noreferrer" aria-label={`Open ${a.name}`}>
                <span className="assign-bar" aria-hidden="true"><i /><i /><i /></span>
                <Clip a={a} />
              </a>
              <div className="body">
                <div className="assign-no" style={{ background: a.accent }}>TASK {String(i + 1).padStart(2, "0")} · INTERNSHIP</div>
                <h3>{a.name}</h3>
                <p className="brief"><b>The brief</b>{a.brief}</p>
                <p className="brief"><b>What I built</b>{a.built}</p>
                <ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="chips">{a.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                <div className="card-actions">
                  <a className="btn sm teal" href={a.live.url} target="_blank" rel="noreferrer">{a.live.label} ↗</a>
                  {a.video && <a className="btn sm coral" href={a.video} target="_blank" rel="noreferrer">Demo video</a>}
                  <a className="btn sm" href={a.repo} target="_blank" rel="noreferrer"><GitHubIcon className="ic" /> Code</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
