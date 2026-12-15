"use client";
import { useState } from "react";
import { profile } from "@/data/profile";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon } from "./Icons";
import Reveal from "./Reveal";

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    if (!FORMSPREE) {
      // No form backend configured: open the visitor's mail app with everything filled in.
      const body = `${message}\n\n— ${name} (${email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${name || "your portfolio"}`)}&body=${encodeURIComponent(body)}`;
      setState("sent");
      return;
    }
    setState("sending");
    try {
      const r = await fetch(`https://formspree.io/f/${FORMSPREE}`, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setState(r.ok ? "sent" : "error");
      if (r.ok) (e.target as HTMLFormElement).reset();
    } catch {
      setState("error");
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {}
  };

  return (
    <section id="contact" className="contact section-pad" aria-label="Contact">
      <div className="container">
        <Reveal>
          <span className="kicker" style={{ background: "#fff" }}>CONTACT</span>
          <h2 className="section-title" style={{ color: "#fff", WebkitTextStroke: "2.5px var(--ink)", paintOrder: "stroke fill", textShadow: "5px 5px 0 var(--ink)" }}>SEND A PING</h2>
          <p className="section-sub" style={{ color: "var(--ink)" }}>Internships, hackathon teams, collaborations or just a hello. I reply fast.</p>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="coords">
            <h3>BASE COORDINATES</h3>
            <div className="coord" style={{ borderTop: "none" }}>
              <span className="ic"><MailIcon /></span>
              <a href={`mailto:${profile.email}`} style={{ textDecoration: "none" }}>{profile.email}</a>
              <button className="copy-btn" onClick={copy}>{copied ? "COPIED!" : "COPY"}</button>
            </div>
            <a className="coord" href={profile.links.linkedin} target="_blank" rel="noreferrer"><span className="ic"><LinkedInIcon /></span>linkedin.com/in/saketkumar207</a>
            <a className="coord" href={profile.links.github} target="_blank" rel="noreferrer"><span className="ic"><GitHubIcon /></span>github.com/Saket207</a>
            <a className="coord" href={profile.links.leetcode} target="_blank" rel="noreferrer"><span className="ic"><LeetCodeIcon /></span>LeetCode · 150+ solved</a>
            <div className="coord"><span className="ic">📍</span>{profile.location}</div>
            <a className="btn amber" href={profile.resume} download style={{ marginTop: 16 }}>Download resume (PDF) ↓</a>
          </Reveal>
          <Reveal className="panel form" delay={100}>
            {state === "sent" && <div className="pow burst">POW!<br />SENT!</div>}
            <form onSubmit={submit}>
              <label htmlFor="name">YOUR NAME</label>
              <input id="name" name="name" required autoComplete="name" placeholder="Tony from Stark Labs" />
              <label htmlFor="email">YOUR EMAIL</label>
              <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@company.com" />
              <label htmlFor="message">MESSAGE</label>
              <textarea id="message" name="message" required placeholder="We'd love you on our team for…" />
              <button className="btn coral" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Broadcasting…" : "Broadcast message ⚡"}
              </button>
              {state === "error" && <div className="form-note">Something went wrong. Email me directly at {profile.email}.</div>}
              {!FORMSPREE && <div className="form-note">Opens your email app with the message ready to send.</div>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
