import type { Metadata } from "next";
import Link from "next/link";
import { education, experience, hallOfFame, leadership, patent, profile, skills } from "@/data/profile";
import { liveLabel, projects } from "@/data/projects";
import { assignments } from "@/data/assignments";

export const metadata: Metadata = {
  title: "Saket Kumar · Recruiter mode (plain text)",
  description: "Saket Kumar's portfolio as fast plain text: experience, projects, skills, education and achievements.",
};

export default function Recruiter() {
  return (
    <article className="recruiter">
      <p className="mono" style={{ fontSize: 12 }}><Link href="/">← Back to the comic version</Link></p>
      <h1>Saket Kumar</h1>
      <p className="meta">
        {profile.degree} · {profile.college} · CGPA {profile.cgpa} · {profile.location}
        <br />
        <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.links.linkedin}>LinkedIn</a> · <a href={profile.links.github}>GitHub</a> · <a href={profile.links.leetcode}>LeetCode</a> · <a href={profile.resume} download>Resume (PDF)</a>
      </p>
      <p>{profile.summary}</p>

      <h2>Experience</h2>
      {experience.map((x) => (
        <div key={x.org}>
          <h3>{x.role}, {x.org} <span className="meta">({x.when}, {x.where})</span></h3>
          <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}

      <h2>Projects</h2>
      {projects.map((p) => (
        <div key={p.id}>
          <h3>{p.name} <span className="meta">· {p.category} · {p.live && <><a href={p.live.url}>{liveLabel[p.live.kind]}</a> · </>}{p.video && <><a href={p.video}>Demo video</a> · </>}<a href={p.repo}>GitHub</a></span></h3>
          <p style={{ margin: "2px 0" }}>{p.oneLiner}</p>
          <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          <p className="meta">Stack: {p.stack.join(", ")}</p>
        </div>
      ))}

      <h2>Internship assignments</h2>
      <p className="meta">Take-home tasks done while applying for internships, kept apart from the projects above.</p>
      {assignments.map((a) => (
        <div key={a.id}>
          <h3>{a.name} <span className="meta">· <a href={a.live.url}>{a.live.label}</a> · {a.video && <><a href={a.video}>Demo video</a> · </>}<a href={a.repo}>GitHub</a></span></h3>
          <p style={{ margin: "2px 0" }}>{a.built}</p>
          <p className="meta">Stack: {a.stack.join(", ")}</p>
        </div>
      ))}

      <h2>Achievements</h2>
      <ul>
        {hallOfFame.map((h) => <li key={h.id}><b>{h.kicker}: {h.title}.</b> {h.body}</li>)}
      </ul>
      <p className="meta">Patent: {patent.office}, Application No. {patent.number}, published {patent.published}, &ldquo;{patent.title}&rdquo;.</p>

      <h2>Skills</h2>
      <ul>{skills.map((s) => <li key={s.group}><b>{s.group}:</b> {s.items.join(", ")}</li>)}</ul>

      <h2>Education</h2>
      <ul>{education.map((e) => <li key={e.school}><b>{e.school}</b>, {e.what} ({e.when}){e.score ? `, ${e.score}` : ""}</li>)}</ul>

      <h2>Leadership</h2>
      <ul>{leadership.map((l) => <li key={l.org}><b>{l.role}</b>, {l.org}: {l.point}</li>)}</ul>
    </article>
  );
}
