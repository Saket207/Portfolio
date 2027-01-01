"use client";
import { useEffect, useRef, useState } from "react";
import { dwell, scrollToY } from "@/lib/scroll";
import { education, experience, hallOfFame, leadership, patent, profile, roles, skills } from "@/data/profile";

/* ---------- pages ---------- */
const Cover = () => (
  <div className="leaf-face cover" style={{ position: "absolute" }}>
    <div className="cover-top">
      <span>ISSUE #207<br />DEC 2026</span>
      <span className="publisher">FITRATT<br />COMICS</span>
    </div>
    <div style={{ position: "relative", zIndex: 3 }}>
      <div className="cover-title">SAKET<br />KUMAR</div>
      <div className="mono" style={{ fontWeight: 800, fontSize: 12, marginTop: 8, background: "#0d0f14", color: "#fff", display: "inline-block", padding: "4px 8px" }}>
        ENGINEER EDITION
      </div>
    </div>
    <img className="cover-photo" src="/img/hero/saket.webp" alt="" />
    <div className="cover-burst burst">THE ORIGIN STORY</div>
  </div>
);

const WhoAmI = () => (
  <>
    <h3 className="page-h"><small>CHAPTER 0 · PAGE 1</small>WHO AM I?</h3>
    <div className="mini-panels">
      {roles.map((r, i) => (
        <div className="mini-panel" key={r.title} style={{ background: ["#e6fbf7", "#fff4dc", "#ffe6eb"][i] }}>
          <h4>{r.title}</h4>
          <p>{r.blurb}</p>
          <div className="chips">{r.stack.slice(0, 6).map((s) => <span className="chip" key={s}>{s}</span>)}</div>
        </div>
      ))}
    </div>
  </>
);

const Origin = () => (
  <>
    <h3 className="page-h"><small>PAGE 2</small>ORIGIN</h3>
    <p style={{ fontSize: "clamp(11px, 1vw, 14px)", lineHeight: 1.45, margin: "0 0 10px" }}>{profile.summary}</p>
    {education.map((e) => (
      <div className="mission" key={e.school} style={{ borderColor: "#00C2A8" }}>
        <b>{e.school}</b>
        <div className="when">{e.what} · {e.when}{e.score ? ` · ${e.score}` : ""}</div>
      </div>
    ))}
    <div className="seal" style={{ background: "#00C2A8" }}>CGPA<br /><span style={{ fontSize: "2.2em" }}>9.45</span></div>
  </>
);

const Arsenal = ({ part }: { part: 0 | 1 }) => {
  const groups = part === 0 ? skills.slice(0, 4) : skills.slice(4);
  return (
    <>
      <h3 className="page-h"><small>PAGE {part === 0 ? 3 : 4}</small>ARSENAL {part === 0 ? "I" : "II"}</h3>
      {groups.map((g) => (
        <div className="skill-group" key={g.group}>
          <h5>{g.group}</h5>
          <div className="chips">{g.items.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
        </div>
      ))}
    </>
  );
};

const Missions = () => (
  <>
    <h3 className="page-h"><small>PAGE 5</small>MISSIONS LOG</h3>
    {experience.map((x) => (
      <div className="mission" key={x.org}>
        <b>{x.role} · {x.org}</b>
        <div className="when">{x.when} · {x.where}</div>
        <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    ))}
  </>
);

const Leadership = () => (
  <>
    <h3 className="page-h"><small>PAGE 6</small>THE SQUAD</h3>
    {leadership.map((l, i) => (
      <div className="mini-panel" key={l.org} style={{ marginBottom: 8, display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", display: "grid", placeItems: "center", background: ["#FFB020", "#3D5AFE", "#3FB950"][i], color: i === 1 ? "#fff" : "#0d0f14", fontFamily: "var(--f-title)", fontSize: 12, border: "2.5px solid #0d0f14" }}>{l.badge}</div>
        <div>
          <h4>{l.role}</h4>
          <p style={{ margin: 0 }}><b>{l.org}</b><br />{l.point}</p>
        </div>
      </div>
    ))}
  </>
);

const Fame = () => (
  <>
    <h3 className="page-h"><small>PAGE 7</small>HALL OF FAME</h3>
    {hallOfFame.map((h) => (
      <div className="fame-card" key={h.id}>
        <span className="sfx s">{h.sfx}</span>
        <div className="k">{h.kicker}</div>
        <h4>{h.title}</h4>
        <p>{h.body}</p>
      </div>
    ))}
  </>
);

const Patent = () => (
  <>
    <h3 className="page-h"><small>PAGE 8</small>THE PATENT</h3>
    <div className="seal">PATENT<br />PUBLISHED<br />✓</div>
    <div className="mini-panel" style={{ background: "#fff4dc" }}>
      <h4>Application No. {patent.number}</h4>
      <p>{patent.office} · Published {patent.published}</p>
      <p style={{ fontStyle: "italic" }}>&ldquo;{patent.title}&rdquo;</p>
      <p>Invention behind <b>{patent.project}</b>: see Chapter 8.</p>
    </div>
  </>
);

const BackCover = () => (
  <div className="leaf-face back back-cover" style={{ position: "absolute", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
    <div>
      <div className="publisher" style={{ display: "inline-block" }}>FITRATT<br />COMICS</div>
      <h3 className="page-h" style={{ color: "#FFB020", marginTop: 16 }}>TO BE CONTINUED…</h3>
      <p style={{ fontSize: "clamp(11px, 1vw, 14px)" }}>The next chapter is yours. Got an internship, a hackathon team or a wild idea?</p>
    </div>
    <div style={{ display: "grid", gap: 6, fontFamily: "var(--f-mono)", fontSize: "clamp(10px, .9vw, 13px)" }}>
      <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
      <a href={profile.links.linkedin} target="_blank" rel="noreferrer">in /saketkumar207</a>
      <a href={profile.links.github} target="_blank" rel="noreferrer">gh /Saket207</a>
      <a href={profile.resume} download>↓ Resume (PDF)</a>
    </div>
    <div className="mono" style={{ fontSize: 10, color: "#9aa1b1" }}>ISSUE #207 · SCROLL UP TO REWIND</div>
  </div>
);

type Page = { key: string; node: React.ReactNode; special?: "cover" | "back" };
const pages: Page[] = [
  { key: "cover", node: null, special: "cover" },
  { key: "who", node: <WhoAmI /> },
  { key: "origin", node: <Origin /> },
  { key: "arsenal1", node: <Arsenal part={0} /> },
  { key: "arsenal2", node: <Arsenal part={1} /> },
  { key: "missions", node: <Missions /> },
  { key: "squad", node: <Leadership /> },
  { key: "fame", node: <Fame /> },
  { key: "patent", node: <Patent /> },
  { key: "back", node: null, special: "back" },
];

const stepNames = ["Cover", "Who am I", "Arsenal", "Missions", "Hall of Fame", "The end"];
const captions = [
  ["THE ORIGIN STORY", "Scroll to open Issue #207, a comic about how I build things."],
  ["WHO AM I?", "Three hats: AI/ML engineer, full-stack developer and Web3 builder. Plus where it all started."],
  ["THE ARSENAL", "Every tool here has been used in a shipped project, grouped the same way as my resume."],
  ["MISSIONS & SQUAD", "An internship at Zelosify, and the campus clubs I help run."],
  ["HALL OF FAME", "A first prize, a published patent, and 150+ LeetCode problems."],
  ["TO BE CONTINUED…", "Keep scrolling for the projects, told as 13 comic chapters."],
];

function Face({ page, side, n }: { page: Page; side: "front" | "back"; n: number }) {
  if (page.special === "cover") return <Cover />;
  if (page.special === "back") return <BackCover />;
  return (
    <div className={`leaf-face ${side === "back" ? "back" : ""}`}>
      <div className="fit">{page.node}</div>
      <span className="page-num">{n}</span>
    </div>
  );
}

export default function ComicBook() {
  const sectionRef = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0); // desktop: 0..5
  const [mStep, setMStep] = useState(0); // mobile: 0..9
  const [mobile, setMobile] = useState(false);
  const touch = useRef<number | null>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (mobile) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      setStep(Math.min(5, Math.floor(p * 6.2)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobile]);

  // Phones: pages turn with your finger as you scroll, then settle flat on the nearest page.
  useEffect(() => {
    if (!mobile) return;
    const last = pages.length - 1;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, cur = -1, raf = 0, idle = 0;
    const paint = () => {
      const at = Math.floor(cur + 0.001);
      leafRefs.current.forEach((el, i) => {
        if (!el) return;
        const a = i === last ? 0 : Math.min(1, Math.max(0, cur - i));
        const lift = Math.sin(a * Math.PI);
        el.style.transform = `translateZ(${(lift * 40).toFixed(1)}px) rotateY(${(-180 * a).toFixed(2)}deg)`;
        el.style.zIndex = String(a < 0.5 ? 60 - i : 20 + i);
        el.style.visibility = Math.abs(i - at) <= 1 ? "visible" : "hidden";
        el.style.pointerEvents = i === Math.round(cur) ? "auto" : "none";
        el.style.setProperty("--shade", (lift * 0.45).toFixed(3));
      });
      setMStep(Math.min(last, Math.max(0, Math.round(cur))));
    };
    const tick = () => {
      raf = 0;
      const d = target - cur;
      cur = reduce || Math.abs(d) < 0.002 ? target : cur + d * 0.2;
      paint();
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const go = (t: number) => { target = t; if (!raf) raf = requestAnimationFrame(tick); };
    const onScroll = () => {
      const el = sectionRef.current, st = stickyRef.current;
      if (!el || !st) return;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - st.offsetHeight)));
      const x = Math.min(last, dwell(p * last, 0.2));
      go(reduce ? Math.round(x) : x);
      clearTimeout(idle);
      idle = window.setTimeout(() => go(Math.round(target)), 160);
    };
    onScroll();
    cur = target = Math.round(target);
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); clearTimeout(idle); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [mobile]);

  // Phones: size each page's text so it fills the page and nothing is ever cut off.
  useEffect(() => {
    if (!mobile) return;
    const fit = () => leafRefs.current.forEach((leaf) => {
      const face = leaf?.querySelector<HTMLElement>(".leaf-face"), box = leaf?.querySelector<HTMLElement>(".fit");
      if (!face || !box) return;
      const cs = getComputedStyle(face);
      const room = face.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      let lo = 0.6, hi = 1.3;
      for (let k = 0; k < 7; k++) {
        const z = (lo + hi) / 2;
        box.style.width = `${100 / z}%`;
        if (box.offsetHeight * z <= room) lo = z; else hi = z;
      }
      box.style.width = `${100 / lo}%`;
      box.style.transform = `scale(${lo})`;
    });
    fit();
    document.fonts?.ready.then(fit);
    let w = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== w) { w = window.innerWidth; fit(); } };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobile]);

  const turnTo = (i: number) => {
    const el = sectionRef.current, st = stickyRef.current;
    if (!el || !st) return;
    const k = Math.min(pages.length - 1, Math.max(0, i));
    scrollToY(el.offsetTop + ((el.offsetHeight - st.offsetHeight) * k) / (pages.length - 1), { duration: 0.8 });
  };

  const jump = (s: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    scrollToY(el.offsetTop + (total * (s + 0.5)) / 6.2);
  };

  // Desktop: 5 leaves, each with a front and a back page.
  const leaves = Array.from({ length: 5 }, (_, k) => ({ front: pages[2 * k], back: pages[2 * k + 1], k }));
  const bookState = step === 0 ? "closed" : step === 5 ? "end" : "open";
  const capIdx = mobile ? [0, 1, 1, 2, 2, 3, 3, 4, 4, 5][mStep] : step;

  return (
    <section id="about" ref={sectionRef} className="book-section halftone-dark" aria-label="About Saket">
      <div className="book-sticky" ref={stickyRef}>
        <div className="book-caption">
          <span className="kicker">ABOUT · CHAPTER 0</span>
          <h2>{captions[capIdx][0]}</h2>
          <p>{captions[capIdx][1]}</p>
          {!mobile && (
            <div className="book-progress" role="tablist" aria-label="Comic pages">
              {stepNames.map((n, i) => (
                <button key={n} className={i === step ? "on" : ""} onClick={() => jump(i)} role="tab" aria-selected={i === step}>{n}</button>
              ))}
            </div>
          )}
        </div>

        <div className="book-stage">
          {!mobile ? (
            <div className={`book ${bookState}`}>
              {leaves.map(({ front, back, k }) => {
                const flipped = step > k;
                return (
                  <div key={k} className={`leaf ${flipped ? "flipped" : ""}`} style={{ zIndex: flipped ? k + 1 : 10 - k }} aria-hidden={false}>
                    <Face page={front} side="front" n={2 * k} />
                    <Face page={back} side="back" n={2 * k + 1} />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="book-phone">
              <div
                className="book"
                onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
                onTouchEnd={(e) => {
                  if (touch.current == null) return;
                  const dx = e.changedTouches[0].clientX - touch.current;
                  if (dx < -40) turnTo(mStep + 1);
                  if (dx > 40) turnTo(mStep - 1);
                  touch.current = null;
                }}
              >
                {pages.map((p, i) => (
                  <div key={p.key} className="leaf" ref={(el) => { leafRefs.current[i] = el; }} style={{ zIndex: 60 - i }}>
                    {p.special === "back" ? (
                      <div className="leaf-face back-cover" style={{ position: "absolute" }}>
                        <BackCoverInner />
                      </div>
                    ) : (
                      <Face page={p} side="front" n={i} />
                    )}
                    <div className="leaf-face back paper-back" aria-hidden="true"><span>FITRATT<br />COMICS</span></div>
                  </div>
                ))}
              </div>
              <div className="book-mobile-nav">
                <button className="btn sm" onClick={() => turnTo(mStep - 1)} disabled={mStep === 0} aria-label="Previous page">◀</button>
                <div className="book-meter" aria-label={`Page ${mStep + 1} of ${pages.length}`}>
                  <div>{pages.map((q, k) => <i key={q.key} className={k <= mStep ? "on" : ""} />)}</div>
                  <span>{mStep === 0 ? "SCROLL TO TURN THE PAGE ↓" : `PAGE ${mStep + 1} / ${pages.length}`}</span>
                </div>
                <button className="btn sm amber" onClick={() => turnTo(mStep + 1)} disabled={mStep === pages.length - 1} aria-label="Next page">▶</button>
              </div>
            </div>
          )}
        </div>
        {!mobile && <div className="book-hint">{step < 5 ? "SCROLL TO TURN THE PAGE ↓" : "SCROLL UP TO REWIND ↑"}</div>}
      </div>
    </section>
  );
}

function BackCoverInner() {
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
      <div>
        <div className="publisher" style={{ display: "inline-block" }}>FITRATT<br />COMICS</div>
        <h3 className="page-h" style={{ color: "#FFB020", marginTop: 16 }}>TO BE CONTINUED…</h3>
        <p>The next chapter is yours. Got an internship, a hackathon team or a wild idea?</p>
      </div>
      <div style={{ display: "grid", gap: 8, fontFamily: "var(--f-mono)", fontSize: 14 }}>
        <a href={`mailto:${profile.email}`}>✉ {profile.email}</a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">in /saketkumar207</a>
        <a href={profile.links.github} target="_blank" rel="noreferrer">gh /Saket207</a>
        <a href={profile.resume} download>↓ Resume (PDF)</a>
      </div>
      <div className="mono" style={{ fontSize: 10, color: "#9aa1b1" }}>ISSUE #207 · NEXT: THE PROJECTS ↓</div>
    </div>
  );
}
