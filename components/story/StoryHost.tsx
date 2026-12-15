"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { projects } from "@/data/projects";

const StoryMode = dynamic(() => import("./StoryMode"), { ssr: false });

/** Open a chapter from anywhere: openStory("aura"). Also supports #story-<id> links. */
export function openStory(id: string) {
  window.dispatchEvent(new CustomEvent("open-story", { detail: id }));
}

export default function StoryHost() {
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: Event) => setId((e as CustomEvent<string>).detail);
    window.addEventListener("open-story", on);
    const fromHash = () => {
      const m = window.location.hash.match(/^#story-(.+)$/);
      if (m && projects.some((p) => p.id === m[1])) setId(m[1]);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => { window.removeEventListener("open-story", on); window.removeEventListener("hashchange", fromHash); };
  }, []);
  const close = useCallback(() => {
    setId(null);
    if (window.location.hash.startsWith("#story-")) history.replaceState(null, "", window.location.pathname);
  }, []);
  const project = projects.find((p) => p.id === id);
  if (!project) return null;
  return <StoryMode project={project} onClose={close} onGo={setId} />;
}
