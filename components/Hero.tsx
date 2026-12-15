import { profile } from "@/data/profile";
import HeroArt from "./hero/HeroArt";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="home" className="hero bg-grid">
      <div className="hero-left hero-enter">
        <div><span className="kicker">HEY, I&apos;M</span></div>
        <h1 className="title hero-name" style={{ position: "relative", marginTop: 18 }}>
          <span className="outline-text">{profile.first}</span>
          <span className="outline-teal">{profile.last}</span>
          <span className="alias neon-sign" title="My secret identity">
            a.k.a. <b>FITRATT</b>
          </span>
        </h1>
        <div className="hero-sub">
          <span className="desk-only">{profile.degree}</span> · {profile.collegeShort}
        </div>
        <p className="hero-tag">
          Full-stack + AI engineer. I build <span className="k1">intelligent</span>, <span className="k2">secure</span> and{" "}
          <span className="k3">useful</span> products, from AI health screening to on-chain insurance.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="btn teal">Explore my work →</a>
          <a href={profile.resume} className="btn" download>Download resume ↓</a>
        </div>
        <div className="hero-socials">
          <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
          <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a className="icon-btn" href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><LeetCodeIcon /></a>
          <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
        </div>
        <div className="hero-foot">ISSUE #207 · ENGINEER EDITION · SCROLL ↓</div>
      </div>
      <HeroArt />
    </section>
  );
}
