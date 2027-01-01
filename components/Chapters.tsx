"use client";
import { useState } from "react";
import { liveLabel, projects } from "@/data/projects";
import { GitHubIcon } from "./Icons";
import { openStory } from "./story/StoryHost";
import Reveal from "./Reveal";

const filters = [
  { id: "all", label: `All ${projects.length}`, test: () => true },
  { id: "live", label: "Try it live", test: (p: (typeof projects)[number]) => !!p.live },
  { id: "featured", label: "Featured", test: (p: (typeof projects)[number]) => p.featured },
  { id: "ai", label: "AI / ML", test: (p: (typeof projects)[number]) => /AI|Vision/.test(p.category) },
  { id: "chain", label: "Blockchain", test: (p: (typeof projects)[number]) => /Blockchain/.test(p.category) },
  { id: "health", label: "Health", test: (p: (typeof projects)[number]) => /Health/.test(p.category) },
];

export default function Chapters() {
  const [f, setF] = useState("all");
  const [all, setAll] = useState(false); // phones start with six cards
  const [open, setOpen] = useState<Record<string, boolean>>({}); // phones fold the long details away
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  const list = projects.filter(filters.find((x) => x.id === f)!.test);

  return (
    <section className="chapters section-pad bg-grid" id="chapters" aria-label="All project chapters">
      <div className="container">
        <Reveal>
          <span className="kicker">THE COLLECTED EDITION</span>
          <h2 className="section-title">EVERY CHAPTER,<br /><span style={{ color: "var(--teal-d)" }}>IN DETAIL</span></h2>
          <p className="section-sub">The full case file for each project: what it does, how it's built, the numbers, and the code. Press ▶ to watch its story in 3D.</p>
        </Reveal>
        <div className="filter-row" role="tablist">
          {filters.map((x) => (
            <button key={x.id} className={f === x.id ? "on" : ""} onClick={() => setF(x.id)} role="tab" aria-selected={f === x.id}>{x.label}</button>
          ))}
        </div>
        <div className={`chapter-grid ${f === "all" && !all ? "short" : ""}`}>
          {list.map((p, k) => (
            <Reveal key={p.id} className="panel chapter-card" as="article" delay={(k % 2) * 80}>
              <div className="img">
                {!p.image.real && <span className="illus-tag">Illustration</span>}
                {p.live && <span className="live-tag">{p.live.kind === "tour" ? "TOUR" : "LIVE"}</span>}
                <span className="num">CH. {p.num}</span>
                {p.badge && <span className="ribbon">{p.badge}</span>}
                <img src={p.image.src} alt={p.image.alt} loading="lazy" />
              </div>
              <div className="body">
                <div className="cat">{p.category}</div>
                <h3>{p.name}</h3>
                <div className="ct">Chapter {p.num}: &ldquo;{p.chapter}&rdquo;</div>
                <p style={{ margin: 0 }}>{p.oneLiner}</p>
                <div className="metrics">
                  {p.metrics.map((m) => <div key={m.k}><b>{m.v}</b><span>{m.k}</span></div>)}
                </div>
                <button className="more-btn" aria-expanded={!!open[p.id]} onClick={() => setOpen((o) => ({ ...o, [p.id]: !o[p.id] }))}>{open[p.id] ? "Hide details −" : "How it works +"}</button>
                <div className={`more ${open[p.id] ? "open" : ""}`}>
                <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
                {p.gallery && (
                  <div className="gallery-row">
                    {p.gallery.map((g) => (
                      <button key={g.src} onClick={() => setZoom(g)} aria-label={`Open screenshot: ${g.alt}`}><img src={g.src} alt="" loading="lazy" /></button>
                    ))}
                    <span className="mono" style={{ fontSize: 11, alignSelf: "center", color: "#555" }}>from README</span>
                  </div>
                )}
                </div>
                <div className="card-actions">
                  <button className="btn sm ink" onClick={() => openStory(p.id)}>▶ Play the story</button>
                  {p.live && <a className="btn sm teal" href={p.live.url} target="_blank" rel="noreferrer">{liveLabel[p.live.kind]} ↗</a>}
                  {p.video && <a className="btn sm coral" href={p.video} target="_blank" rel="noreferrer">Demo video</a>}
                  <a className="btn sm" href={p.repo} target="_blank" rel="noreferrer"><GitHubIcon className="ic" /> GitHub</a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        {f === "all" && !all && <button className="btn amber show-all" onClick={() => setAll(true)}>Show all {projects.length} chapters ↓</button>}
      </div>
      {zoom && (
        <div data-lenis-prevent className="modal" onClick={() => setZoom(null)} role="dialog" aria-label={zoom.alt}>
          <button className="btn sm coral modal-close" aria-label="Close">✕</button>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
    </section>
  );
}
