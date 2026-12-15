import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import RadarNav from "@/components/RadarNav";
import { experience, leadership, patent, profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Achievements · Saket Kumar · Issue #207",
  description: "BIOFORGE Hackathon 2026 first prize, a published Indian patent (No. 202641035966), AWS Cloud Club, Zelosify internship and more.",
};

const issues = [
  { id: "bioforge", n: "1" },
  { id: "patent", n: "2" },
  { id: "aws", n: "3" },
  { id: "zelosify", n: "4" },
  { id: "clubs", n: "5" },
  { id: "leetcode", n: "6" },
];

function Trophy() {
  return (
    <svg className="trophy" viewBox="0 0 120 130" aria-hidden="true">
      <path d="M30 10h60v28a30 30 0 0 1-60 0Z" fill="#FFB020" stroke="#0d0f14" strokeWidth="5" />
      <path d="M30 18H12v8a20 20 0 0 0 20 20M90 18h18v8a20 20 0 0 1-20 20" fill="none" stroke="#0d0f14" strokeWidth="5" />
      <rect x="52" y="66" width="16" height="22" fill="#FFB020" stroke="#0d0f14" strokeWidth="5" />
      <rect x="34" y="88" width="52" height="16" fill="#0d0f14" />
      <rect x="26" y="104" width="68" height="18" fill="#FF4D6D" stroke="#0d0f14" strokeWidth="5" />
      <text x="60" y="44" textAnchor="middle" fontFamily="Bungee" fontSize="24" fill="#0d0f14">1</text>
    </svg>
  );
}

export default function Achievements() {
  const z = experience[0];
  return (
    <>
      <div className="bg-grid">
        <div className="container issues">
          <span className="kicker">HALL OF FAME</span>
          <h1 className="section-title" style={{ marginTop: 16 }}>THE ACHIEVEMENTS<br /><span className="outline-teal">ANTHOLOGY</span></h1>
          <p className="section-sub">Six short issues: the wins, the patent, the internship and the clubs. Use the radar (bottom right) to jump between issues.</p>

          <article className="issue" id="bioforge">
            <div className="issue-head"><span className="no">ISSUE #1</span><h2>BIOFORGE HACKATHON 2026</h2></div>
            <div className="page-grid">
              <div className="cpanel w2 amber" style={{ textAlign: "center" }}>
                <span className="sfx">KA-BOOM!</span>
                <Trophy />
                <h3>1st PRIZE</h3>
              </div>
              <div className="cpanel w4">
                <h3>The win</h3>
                <p>First prize at the BIOFORGE Hackathon 2026, organised by the Department of Biotechnology × AssistHealth.</p>
                <p>The winning build was <b>NeuroSense</b>: an AI early-screening tool for Alzheimer&apos;s and dementia that listens to how a person speaks, extracts 22 speech biomarkers across 8 Indian languages, and scores risk with an 8-qubit quantum-classical model.</p>
                <Link className="btn sm ink" href="/#story-neurosense">▶ Play the NeuroSense story</Link>
              </div>
              <div className="cpanel w3 ink"><h3 style={{ color: "var(--teal)" }}>22</h3><p>speech biomarkers: pitch, pauses, jitter, shimmer and more.</p></div>
              <div className="cpanel w3 teal"><h3>8 languages</h3><p>Multilingual Whisper speech recognition so people can be screened in their own language.</p></div>
            </div>
          </article>

          <article className="issue" id="patent">
            <div className="issue-head"><span className="no">ISSUE #2</span><h2>PATENT PUBLISHED</h2></div>
            <div className="page-grid">
              <div className="cpanel w2 ink" style={{ display: "grid", placeItems: "center" }}>
                <div className="seal" style={{ width: 150, fontSize: 14 }}>PATENT<br />PUBLISHED<br />✓</div>
              </div>
              <div className="cpanel w4">
                <span className="sfx">STAMP!</span>
                <h3>Application No. {patent.number}</h3>
                <p><b>{patent.office}</b> · Published {patent.published}</p>
                <p style={{ fontStyle: "italic" }}>&ldquo;{patent.title}&rdquo;</p>
                <p>The invention behind <b>LogicLab Pro</b>, an interactive logic-gate simulator with real-time Boolean synthesis, a teacher dashboard and automatically graded student challenges.</p>
                <Link className="btn sm ink" href="/#story-logiclab-pro">▶ Play the LogicLab Pro story</Link>
              </div>
            </div>
          </article>

          <article className="issue" id="aws">
            <div className="issue-head"><span className="no">ISSUE #3</span><h2>AWS CLOUD CLUB, DSCE</h2></div>
            <div className="page-grid">
              <div className="cpanel w2 blue" style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
                <div className="big" style={{ color: "#FFB020" }}>AWS</div>
                <div className="label">Cloud Club</div>
              </div>
              <div className="cpanel w4">
                <span className="sfx">ZAP!</span>
                <h3>{leadership[0].role}</h3>
                <p>{leadership[0].point}</p>
                <p>Bringing sponsors on board means pitching, negotiating and following through, so students get hands-on AWS workshops and better hackathons.</p>
              </div>
            </div>
          </article>

          <article className="issue" id="zelosify">
            <div className="issue-head"><span className="no">ISSUE #4</span><h2>INTERNSHIP: ZELOSIFY</h2></div>
            <div className="page-grid">
              <div className="cpanel w4">
                <h3>{z.role}</h3>
                <p className="mono" style={{ fontSize: 13 }}>{z.when} · {z.where}</p>
                <ul>{z.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="cpanel w2 coral" style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
                <div className="big">10+</div>
                <div className="label">blogs optimised</div>
              </div>
            </div>
          </article>

          <article className="issue" id="clubs">
            <div className="issue-head"><span className="no">ISSUE #5</span><h2>THE CLUBS</h2></div>
            <div className="page-grid">
              {leadership.slice(1).map((l, i) => (
                <div key={l.org} className={`cpanel w3 ${i === 0 ? "teal" : "amber"}`}>
                  <span className="sfx">{i === 0 ? "Σ!" : "BIO!"}</span>
                  <h3>{l.role}</h3>
                  <p><b>{l.org}</b></p>
                  <p>{l.point}</p>
                  {i === 0 && <Link className="btn sm" href="/#story-quest-for-teamid">▶ Quest for TeamID story</Link>}
                </div>
              ))}
            </div>
          </article>

          <article className="issue" id="leetcode">
            <div className="issue-head"><span className="no">ISSUE #6</span><h2>THE GRIND</h2></div>
            <div className="page-grid">
              <div className="cpanel w2 ink" style={{ textAlign: "center" }}>
                <div className="big" style={{ color: "var(--amber)" }}>150+</div>
                <div className="label">LeetCode problems</div>
              </div>
              <div className="cpanel w2"><h3>CGPA 9.45</h3><p>B.E. CSE (Internet &amp; Cyber Security), Dayananda Sagar College of Engineering, 2024 to present.</p></div>
              <div className="cpanel w2 teal">
                <h3>Keep reading</h3>
                <p>The projects are told as 12 comic chapters on the home page.</p>
                <Link className="btn sm" href="/#projects">Go to projects →</Link>
              </div>
            </div>
            <p style={{ marginTop: 24 }}>
              <a className="btn" href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode profile →</a>
            </p>
          </article>
        </div>
      </div>
      <RadarNav ids={issues} />
      <Footer />
    </>
  );
}
