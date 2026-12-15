"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Outlines, Stars, Text, useTexture } from "@react-three/drei";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projects } from "@/data/projects";

const GAP = 14;
const INK = "#0d0f14";

function windowTexture(seed: number, tint: string) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = tint; ctx.fillRect(0, 0, 64, 128);
  let s = seed;
  for (let y = 6; y < 124; y += 10) for (let x = 5; x < 60; x += 11) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    ctx.fillStyle = r > 0.62 ? "#ffd36b" : r > 0.5 ? "#6fe3d3" : "rgba(0,0,0,.35)";
    ctx.fillRect(x, y, 6, 6);
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Buildings() {
  const items = useMemo(() => {
    const out: { x: number; z: number; w: number; h: number; d: number; tex: number }[] = [];
    let s = 42;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    const len = projects.length * GAP + 30;
    for (let z = 12; z > -len; z -= 4.5) {
      for (const side of [-1, 1]) {
        const w = 3 + rnd() * 2.5;
        out.push({ x: side * (8.5 + rnd() * 3), z: z + rnd() * 1.5, w, h: 6 + rnd() * 16, d: 3 + rnd() * 2, tex: Math.floor(rnd() * 4) });
      }
    }
    return out;
  }, []);
  const texes = useMemo(() => ["#2a2350", "#1d3a4a", "#3a1f3d", "#24304f"].map((c, i) => windowTexture(17 + i * 31, c)), []);
  return (
    <group>
      {items.map((b, i) => {
        const t = texes[b.tex].clone();
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(Math.max(1, Math.round(b.w / 2)), Math.max(1, Math.round(b.h / 5)));
        t.needsUpdate = true;
        return (
          <mesh key={i} position={[b.x, b.h / 2, b.z]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshBasicMaterial map={t} />
            <Outlines thickness={0.06} color={INK} />
          </mesh>
        );
      })}
    </group>
  );
}

function Street() {
  const len = projects.length * GAP + 40;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -len / 2 + 15]}>
        <planeGeometry args={[60, len]} />
        <meshBasicMaterial color="#141726" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -len / 2 + 15]}>
        <planeGeometry args={[11, len]} />
        <meshBasicMaterial color="#232838" />
      </mesh>
      {Array.from({ length: Math.floor(len / 4) }, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 15 - i * 4]}>
          <planeGeometry args={[0.25, 1.8]} />
          <meshBasicMaterial color="#FFB020" />
        </mesh>
      ))}
      {Array.from({ length: Math.floor(len / 9) }, (_, i) => (
        <group key={`l${i}`} position={[i % 2 ? 5.8 : -5.8, 0, 12 - i * 9]}>
          <mesh position={[0, 2, 0]}><cylinderGeometry args={[0.07, 0.09, 4, 6]} /><meshBasicMaterial color="#3a4155" /></mesh>
          <mesh position={[0, 4.05, 0]}><sphereGeometry args={[0.22, 10, 8]} /><meshBasicMaterial color="#ffe08a" toneMapped={false} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Billboard({ i, active, onOpen }: { i: number; active: boolean; onOpen: (id: string) => void }) {
  const p = projects[i];
  const tex = useTexture(`/img/covers/${p.id}.webp`);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const side = i % 2 === 0 ? -1 : 1;
  const [hover, setHover] = useState(false);
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!g.current) return;
    const s = active ? 1.08 : hover ? 1.04 : 1;
    g.current.scale.lerp(new THREE.Vector3(s, s, s), Math.min(1, dt * 6));
  });
  return (
    <group position={[side * 4.6, 0, -i * GAP]} rotation={[0, -side * 0.42, 0]}>
      <mesh position={[0, 2.2, -0.2]}><boxGeometry args={[0.35, 4.4, 0.35]} /><meshBasicMaterial color="#2b3040" /></mesh>
      <group ref={g} position={[0, 5.4, 0]}
        onClick={(e) => { e.stopPropagation(); onOpen(p.id); }}
        onPointerOver={() => { setHover(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
      >
        <mesh>
          <boxGeometry args={[6.6, 3.9, 0.3]} />
          <meshBasicMaterial color={active ? p.accent : "#0d0f14"} />
          <Outlines thickness={0.08} color={INK} />
        </mesh>
        <mesh position={[0, 0, 0.16]}>
          <planeGeometry args={[6.2, 3.49]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <Text font="/fonts/bungee.woff" fontSize={0.36} color="#FFB020" outlineWidth={0.04} outlineColor={INK} position={[-2.6, 2.3, 0.2]} anchorX="left">
          {`CH.${p.num}`}
        </Text>
        {p.badge && (
          <Text font="/fonts/bungee.woff" fontSize={0.26} color="#ffffff" outlineWidth={0.03} outlineColor={INK} position={[2.9, 2.3, 0.2]} anchorX="right">
            {p.badge.toUpperCase()}
          </Text>
        )}
      </group>
    </group>
  );
}

function CameraRig({ pos }: { pos: React.MutableRefObject<number> }) {
  const { camera, size } = useThree();
  const cur = useRef(pos.current);
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    cur.current += (pos.current - cur.current) * Math.min(1, dt * 3.2);
    const f = cur.current;
    const i0 = Math.floor(f), i1 = Math.min(projects.length - 1, i0 + 1), k = f - i0;
    const sx = (i: number) => (i % 2 === 0 ? -1 : 1) * 4.6;
    const bx = sx(i0) * (1 - k) + sx(i1) * k;
    const portrait = size.width / size.height < 0.9;
    const back = portrait ? 13.5 : 9.5;
    camera.position.set(bx * 0.45, portrait ? 5.2 : 4.4, -f * GAP + back);
    look.set(bx * 0.95, 5.2, -f * GAP);
    camera.lookAt(look);
  });
  return null;
}

export default function CityScene({ pos, active, onOpen }: { pos: React.MutableRefObject<number>; active: number; onOpen: (id: string) => void }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ fov: 55, position: [0, 4.4, 10], near: 0.5, far: 140 }} gl={{ antialias: true }}>
      <AdaptiveDpr pixelated />
      <color attach="background" args={["#0b0d18"]} />
      <fog attach="fog" args={["#0b0d18", 22, 70]} />
      <Stars radius={90} depth={40} count={1500} factor={4} fade speed={0.4} />
      <mesh position={[0, 30, -120]}><circleGeometry args={[9, 40]} /><meshBasicMaterial color="#FFB020" /></mesh>
      <Street />
      <Buildings />
      <Suspense fallback={null}>
        {projects.map((p, i) => <Billboard key={p.id} i={i} active={i === active} onOpen={onOpen} />)}
      </Suspense>
      <CameraRig pos={pos} />
    </Canvas>
  );
}
