import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer halftone-dark">
      <div className="container">
        <div className="end">THE END… FOR NOW</div>
        <div className="footer-links">
          <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
          <a href={profile.resume} download>Resume</a>
          <Link href="/#assignments">Internship assignments</Link>
          <Link href="/achievements">Achievements</Link>
          <Link href="/recruiter">Recruiter mode</Link>
        </div>
        <div className="copy">
          © 2026 Saket Kumar · <span className="fit">aka Fitratt</span> · Issue #207
          <br />Built with Next.js + Three.js · psst: type &ldquo;fitratt&rdquo;
        </div>
      </div>
    </footer>
  );
}
