"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Outlines, RoundedBox, Text } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const INK = "#0d0f14";

/** Picks MP4 (H.264) where supported, WebM (VP9) otherwise. */
export function pickSrc(src: string) {
  if (typeof document === "undefined") return src;
  const v = document.createElement("video");
  return v.canPlayType('video/mp4; codecs="avc1.42E01E"') ? src : src.replace(/\.mp4$/, ".webm");
}

function useVideoTexture(src: string, running: boolean) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const vid = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (running) v.play().catch(() => {}); else v.pause();
  }, [running, tex]);
  useEffect(() => {
    let alive = true;
    // Show the poster frame until the video can play.
    new THREE.TextureLoader().load(src.replace(/\.mp4$/, ".jpg"), (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      if (alive) setTex((cur) => cur ?? t);
    });
    const v = document.createElement("video");
    vid.current = v;
    v.src = pickSrc(src);
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.crossOrigin = "anonymous";
    v.preload = "auto";
    const t = new THREE.VideoTexture(v);
    t.colorSpace = THREE.SRGBColorSpace;
    v.addEventListener("playing", () => alive && setTex(t), { once: true });
    v.play().catch(() => {});
    return () => { alive = false; setTex(null); v.pause(); v.removeAttribute("src"); v.load(); t.dispose(); };
  }, [src]);
  return tex;
}

function TV({ src, onScreen, onPrev, onNext, channel, running }: { src: string; onScreen: () => void; onPrev: () => void; onNext: () => void; channel: number; running: boolean }) {
  const tex = useVideoTexture(src, running);
  const g = useRef<THREE.Group>(null);
  const dial1 = useRef<THREE.Mesh>(null);
  const dial2 = useRef<THREE.Mesh>(null);
  const flick = useRef<THREE.MeshBasicMaterial>(null);
  const changedAt = useRef(0);
  useEffect(() => { changedAt.current = performance.now(); }, [src]);
  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (g.current) {
      g.current.rotation.y += ((pointer.x * 0.35 - 0.25) - g.current.rotation.y) * 0.05;
      g.current.rotation.x += ((-pointer.y * 0.12) - g.current.rotation.x) * 0.05;
      g.current.position.y = Math.sin(t * 1.2) * 0.05;
    }
    if (dial1.current) dial1.current.rotation.z = channel * 0.9;
    if (flick.current) {
      const since = (performance.now() - changedAt.current) / 1000;
      flick.current.opacity = Math.max(0, 0.9 - since * 2.2);
    }
  });
  const noise = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64; c.height = 48;
    const ctx = c.getContext("2d")!;
    const d = ctx.createImageData(64, 48);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    ctx.putImageData(d, 0, 0);
    return new THREE.CanvasTexture(c);
  }, []);
  const cursor = (on: boolean) => () => { document.body.style.cursor = on ? "pointer" : ""; };

  return (
    <group ref={g}>
      {/* cabinet */}
      <RoundedBox args={[5.4, 3.9, 2.6]} radius={0.35} smoothness={4} position={[0, 0, -0.6]}>
        <meshToonMaterial color="#FF4D6D" />
        <Outlines thickness={0.05} color={INK} />
      </RoundedBox>
      <RoundedBox args={[4.0, 3.1, 0.3]} radius={0.25} position={[-0.55, 0, 0.72]}>
        <meshToonMaterial color={INK} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[-0.55, 0, 0.9]} onClick={onScreen} onPointerOver={cursor(true)} onPointerOut={cursor(false)}>
        <planeGeometry args={[3.6, 2.7 * 0.72]} />
        {tex ? <meshBasicMaterial key={tex.uuid} map={tex} toneMapped={false} /> : <meshBasicMaterial key="none" color="#111" />}
      </mesh>
      <mesh position={[-0.55, 0, 0.91]}>
        <planeGeometry args={[3.6, 2.7 * 0.72]} />
        <meshBasicMaterial ref={flick} map={noise} transparent opacity={0} toneMapped={false} />
      </mesh>
      {/* control panel */}
      <RoundedBox args={[1.0, 3.1, 0.25]} radius={0.12} position={[2.0, 0, 0.72]}>
        <meshToonMaterial color="#FFB020" />
        <Outlines thickness={0.03} color={INK} />
      </RoundedBox>
      <mesh ref={dial1} position={[2.0, 0.85, 0.9]} rotation={[Math.PI / 2, 0, 0]} onClick={onNext} onPointerOver={cursor(true)} onPointerOut={cursor(false)}>
        <cylinderGeometry args={[0.32, 0.32, 0.2, 24]} />
        <meshToonMaterial color={INK} />
        <Outlines thickness={0.03} color="#ffffff" />
      </mesh>
      <mesh ref={dial2} position={[2.0, 0.0, 0.9]} rotation={[Math.PI / 2, 0, 0]} onClick={onPrev} onPointerOver={cursor(true)} onPointerOut={cursor(false)}>
        <cylinderGeometry args={[0.26, 0.26, 0.2, 24]} />
        <meshToonMaterial color={INK} />
        <Outlines thickness={0.03} color="#ffffff" />
      </mesh>
      {[-0.6, -0.8, -1.0, -1.2].map((y) => (
        <mesh key={y} position={[2.0, y, 0.86]}><boxGeometry args={[0.6, 0.06, 0.02]} /><meshBasicMaterial color={INK} /></mesh>
      ))}
      <Text font="/fonts/bungee.woff" fontSize={0.16} color={INK} position={[2.0, 1.3, 0.86]}>{`CH ${channel + 1}`}</Text>
      {/* antennae + legs */}
      <mesh position={[-0.6, 2.4, -0.6]} rotation={[0, 0, 0.5]}><cylinderGeometry args={[0.04, 0.04, 1.8, 6]} /><meshBasicMaterial color={INK} /></mesh>
      <mesh position={[0.6, 2.4, -0.6]} rotation={[0, 0, -0.5]}><cylinderGeometry args={[0.04, 0.04, 1.8, 6]} /><meshBasicMaterial color={INK} /></mesh>
      <mesh position={[0, 2.0, -0.6]}><sphereGeometry args={[0.22, 12, 10]} /><meshToonMaterial color="#00C2A8" /><Outlines thickness={0.03} color={INK} /></mesh>
      <mesh position={[-1.8, -2.25, -0.6]}><boxGeometry args={[0.3, 0.6, 0.3]} /><meshBasicMaterial color={INK} /></mesh>
      <mesh position={[1.8, -2.25, -0.6]}><boxGeometry args={[0.3, 0.6, 0.3]} /><meshBasicMaterial color={INK} /></mesh>
    </group>
  );
}

export default function TVScene({ running, ...props }: { running: boolean; src: string; channel: number; onScreen: () => void; onPrev: () => void; onNext: () => void }) {
  return (
    <Canvas frameloop={running ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0.3, 9.2], fov: 42 }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 6]} intensity={1.4} />
      <TV {...props} running={running} />
    </Canvas>
  );
}
