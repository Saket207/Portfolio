"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GridIcon, HomeIcon, SendIcon, TrophyIcon, UserIcon } from "./Icons";

const links = [
  { id: "home", href: "/#home", label: "Home", icon: HomeIcon },
  { id: "about", href: "/#about", label: "About", icon: UserIcon },
  { id: "projects", href: "/#projects", label: "Projects", icon: GridIcon },
  { id: "achievements", href: "/achievements", label: "Achievements", short: "Awards", icon: TrophyIcon },
  { id: "contact", href: "/#contact", label: "Contact", icon: SendIcon },
];

export default function Nav() {
  const path = usePathname();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [away, setAway] = useState(false);
  const taps = useRef<number[]>([]);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 860px)");
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      // Phones: the top bar steps aside while the comic book or the city fills the screen.
      setAway(phone.matches && ["about", "projects"].some((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < 40 && r.bottom > 160;
      }));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (path !== "/") {
      setActive(path.startsWith("/achievements") ? "achievements" : "");
      return;
    }
    // The cards, reel and assignments all count as "Projects".
    const tabOf: Record<string, string> = { chapters: "projects", reel: "projects", assignments: "projects" };
    const ids = ["home", "about", "projects", "chapters", "reel", "assignments", "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(tabOf[e.target.id] ?? e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);

  // Tap the logo 5 times quickly: secret identity.
  const onLogo = (e: React.MouseEvent) => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 1800), now];
    if (taps.current.length >= 5) {
      e.preventDefault();
      taps.current = [];
      window.dispatchEvent(new Event("fitratt"));
    }
  };

  return (
    <>
      <header className={`nav ${scrolled ? "scrolled" : ""} ${away ? "away" : ""}`}>
        <Link href="/#home" className="logo" onClick={onLogo} aria-label="Saket Kumar, home">SK</Link>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.slice(0, 4).map((l) => (
              <li key={l.id}>
                <Link href={l.href} className={active === l.id ? "active" : ""}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-right">
          <Link href="/recruiter" className="recruiter-link desk" title="Plain text, fast view">Recruiter mode</Link>
          <Link href="/#contact" className="connect-bubble">LET&apos;S CONNECT!</Link>
        </div>
      </header>
      <nav className="tabbar" aria-label="Mobile">
        {links.map((l) => (
          <Link key={l.id} href={l.href} className={active === l.id ? "active" : ""}>
            <l.icon />
            {l.short ?? l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
