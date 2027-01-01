"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { liveLabel, projects } from "@/data/projects";
import { openStory } from "../story/StoryHost";
import { GitHubIcon } from "../Icons";
import { dwell, scrollToY } from "@/lib/scroll";

const CityScene = dynamic(() => import("./CityScene"), { ssr: false });

export default function ProjectsCity() {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [near, setNear] = useState(false);
  const [mounted, setMounted] = useState(false);
  const touch = useRef<number | null>(null);
  const N = projects.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Only run the 3D city while it is on (or close to) the screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    // Mount early (shaders compile before you arrive), then keep it mounted and just pause it off-screen.
    const pre = new IntersectionObserver(([e]) => e.isIntersecting && setMounted(true), { rootMargin: "1200px 0px" });
    pre.observe(el);
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "100px 0px" });
    io.observe(el);
    return () => { io.disconnect(); pre.disconnect(); };
  }, []);

  useEffect(() => {
    let idle = 0;
    const onScroll = () => {
      const el = section.current;
      if (!el) return;
      if (mobile) {
        // Phones: the finger drives the camera, and it parks at the nearest billboard when you stop.
        const run = el.offsetHeight - (sticky.current?.offsetHeight ?? window.innerHeight);
        const q = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run));
        pos.current = Math.min(N - 1, dwell(q * (N - 1), 0.2));
        setActive(Math.round(pos.current));
        clearTimeout(idle);
        idle = window.setTimeout(() => { pos.current = Math.round(pos.current); }, 160);
        return;
      }
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      pos.current = p * (N - 1);
      setActive(Math.round(pos.current));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(idle); window.removeEventListener("scroll", onScroll); };
  }, [mobile, N]);

  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const b = tabs.current?.children[active] as HTMLElement | undefined;
    const box = tabs.current;
    if (b && box) box.scrollTo({ left: b.offsetLeft - box.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const goTo = (i: number) => {
    const k = Math.max(0, Math.min(N - 1, i));
    const el = section.current;
    if (!el) return;
    const total = el.offsetHeight - (mobile && sticky.current ? sticky.current.offsetHeight : window.innerHeight);
    scrollToY(el.offsetTop + (total * k) / (N - 1), { duration: mobile ? 0.9 : 1.6 });
  };

  const p = projects[active];
  return (
    <section id="projects" ref={section} className="city-section" aria-label="Projects">
      <div
        className="city-sticky"
        ref={sticky}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (!mobile || touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 45) goTo(active + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        <div className="city-canvas">{mounted && <CityScene pos={pos} active={active} onOpen={openStory} running={near} />}</div>
        <div className="city-head">
          <span className="kicker">PROJECTS</span>
          <h2 className="section-title">THE CITY OF<br />{N} CHAPTERS</h2>
        </div>

        <a className="city-skip" href="#chapters">Skip ↓</a>

        <aside className="dossier" aria-live="polite">
          <div className="d-top"><span>DOSSIER {String(p.num).padStart(2, "0")}</span><span>{p.category.toUpperCase()}</span></div>
          <h3>{p.name}</h3>
          <div className="chap">Chapter {p.num}: &ldquo;{p.chapter}&rdquo;</div>
          <p>{p.oneLiner}</p>
          <div className="metric">&gt; {p.metrics[0].k}: <b>{p.metrics[0].v}</b></div>
          <div className="chips">{p.stack.slice(0, 6).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
          <div className="dossier-actions">
            <button className="btn sm ink" onClick={() => openStory(p.id)}>▶ Play story</button>
            {p.live && <a className="btn sm teal" href={p.live.url} target="_blank" rel="noreferrer">{liveLabel[p.live.kind]} ↗</a>}
            <a className="btn sm" href={p.repo} target="_blank" rel="noreferrer"><GitHubIcon className="ic" /> GitHub</a>
          </div>
        </aside>

        <div className="city-arrows">
          <button onClick={() => goTo(active - 1)} aria-label="Previous project">◀</button>
          <button onClick={() => goTo(active + 1)} aria-label="Next project">▶</button>
        </div>
        <div className="city-hint">SCROLL TO DRIVE DOWN THE STREET · CLICK A BILLBOARD TO PLAY ITS STORY</div>
        <div className="city-tabs" role="tablist" ref={tabs}>
          {projects.map((q, i) => (
            <button key={q.id} className={i === active ? "on" : ""} onClick={() => goTo(i)} role="tab" aria-selected={i === active}>
              <span className="n">{q.num}</span>{q.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
