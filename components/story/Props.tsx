"use client";
/* A small library of toon-shaded, outlined props built from primitives.
 * Everything is procedural (no model downloads), so each chapter loads instantly on phones. */
import { Outlines, Sparkles, Text, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Prop } from "@/data/projects";

const INK = "#0d0f14";
const FONT = "/fonts/bungee.woff";

let _grad: THREE.DataTexture | null = null;
function gradient() {
  if (_grad) return _grad;
  const t = new THREE.DataTexture(new Uint8Array([70, 160, 255]), 3, 1, THREE.RedFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  _grad = t;
  return t;
}

type MP = {
  children: React.ReactNode;
  c?: string;
  p?: [number, number, number];
  r?: [number, number, number];
  s?: number | [number, number, number];
  outline?: boolean;
  glow?: boolean;
  opacity?: number;
};

/** Toon mesh with a comic ink outline. */
export function M({ children, c = "#ffffff", p, r, s, outline = true, glow = false, opacity }: MP) {
  return (
    <mesh position={p} rotation={r} scale={s}>
      {children}
      {glow ? (
        <meshBasicMaterial color={c} transparent={opacity !== undefined} opacity={opacity ?? 1} toneMapped={false} />
      ) : (
        <meshToonMaterial color={c} gradientMap={gradient()} transparent={opacity !== undefined} opacity={opacity ?? 1} />
      )}
      {outline && <Outlines thickness={0.035} color={INK} />}
    </mesh>
  );
}

const easeOutBack = (x: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

/** Wraps a prop: pops it in on mount, then applies its idle animation. */
function Animated({ prop, index, children }: { prop: Prop; index: number; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const born = useRef<number | null>(null);
  const seed = useMemo(() => index * 1.7 + 0.3, [index]);
  const base = prop.s ?? 1;
  const [x, y, z] = prop.p ?? [0, 0, 0];
  useFrame(({ clock }) => {
    const el = g.current;
    if (!el) return;
    const t = clock.getElapsedTime();
    if (born.current === null) born.current = t;
    const age = t - born.current - index * 0.09;
    const k = age <= 0 ? 0.001 : age >= 0.55 ? 1 : Math.max(0.001, easeOutBack(age / 0.55));
    let sc = base * k;
    let px = x, py = y, pz = z;
    let rx = 0, ry = prop.r ?? 0, rz = 0;
    const a = prop.a;
    const ts = t + seed;
    if (a === "bob") py += Math.sin(ts * 2.2) * 0.12;
    if (a === "float") { py += Math.sin(ts * 1.4) * 0.2; ry += Math.sin(ts * 0.6) * 0.25; }
    if (a === "spin" && prop.t !== "clock") ry += t * 0.8;
    if (a === "orbit") ry += t * 0.5;
    if (a === "pulse") sc *= 1 + Math.sin(ts * 3) * 0.05;
    if (a === "shake") rz = Math.sin(ts * 18) * 0.05;
    if (a === "slide") px += Math.sin(ts * 0.9) * 0.6;
    if (a === "pop" && age > 0) { const d = Math.max(0, 1 - age * 1.6); py += d * d * 3; rz = d * 0.4; }
    el.position.set(px, py, pz);
    el.rotation.set(rx, ry, rz);
    el.scale.setScalar(sc);
  });
  return <group ref={g} scale={0.001}>{children}</group>;
}

/* ───────── characters ───────── */
function Person({ prop }: { prop: Prop }) {
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const a = prop.a ?? "idle";
  const skin = prop.skin ?? "#c98b5e";
  const shirt = prop.c ?? "#00C2A8";
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + (prop.p?.[0] ?? 0);
    if (!head.current || !armL.current || !armR.current || !body.current) return;
    body.current.position.y = 0;
    body.current.rotation.set(0, 0, 0);
    head.current.rotation.set(0, 0, 0);
    armL.current.rotation.set(0, 0, 0.15);
    armR.current.rotation.set(0, 0, -0.15);
    if (a === "idle") body.current.position.y = Math.sin(t * 2) * 0.03;
    if (a === "talk") { head.current.rotation.x = Math.sin(t * 7) * 0.08; armR.current.rotation.z = -0.5 - Math.sin(t * 4) * 0.4; }
    if (a === "celebrate") { body.current.position.y = Math.abs(Math.sin(t * 5)) * 0.45; armL.current.rotation.z = 2.6; armR.current.rotation.z = -2.6; }
    if (a === "sad") { head.current.rotation.x = 0.45; body.current.rotation.x = 0.12; armL.current.rotation.z = 0.05; armR.current.rotation.z = -0.05; }
    if (a === "walk") { body.current.position.y = Math.abs(Math.sin(t * 6)) * 0.12; armL.current.rotation.x = Math.sin(t * 6) * 0.6; armR.current.rotation.x = -Math.sin(t * 6) * 0.6; }
    if (a === "sleep") { head.current.rotation.z = 0.5 + Math.sin(t * 1.5) * 0.06; body.current.rotation.z = 0.12; }
    if (a === "shake") { head.current.rotation.y = Math.sin(t * 10) * 0.35; armL.current.rotation.z = 2.2; armR.current.rotation.z = -2.2; }
  });
  return (
    <group ref={body}>
      {/* legs */}
      <M c="#2b3040" p={[-0.17, 0.35, 0]}><cylinderGeometry args={[0.13, 0.13, 0.7, 10]} /></M>
      <M c="#2b3040" p={[0.17, 0.35, 0]}><cylinderGeometry args={[0.13, 0.13, 0.7, 10]} /></M>
      {/* torso */}
      <M c={shirt} p={[0, 1.08, 0]}><capsuleGeometry args={[0.36, 0.5, 6, 14]} /></M>
      {/* arms */}
      <group ref={armL} position={[-0.42, 1.38, 0]}>
        <M c={shirt} p={[-0.05, -0.32, 0]}><capsuleGeometry args={[0.1, 0.45, 4, 8]} /></M>
        <M c={skin} p={[-0.05, -0.66, 0]} outline={false}><sphereGeometry args={[0.1, 10, 10]} /></M>
      </group>
      <group ref={armR} position={[0.42, 1.38, 0]}>
        <M c={shirt} p={[0.05, -0.32, 0]}><capsuleGeometry args={[0.1, 0.45, 4, 8]} /></M>
        <M c={skin} p={[0.05, -0.66, 0]} outline={false}><sphereGeometry args={[0.1, 10, 10]} /></M>
      </group>
      {/* head */}
      <group ref={head} position={[0, 1.88, 0]}>
        <M c={skin}><sphereGeometry args={[0.34, 18, 16]} /></M>
        <M c={prop.hair ?? "#1a1a1a"} p={[0, 0.1, -0.04]} s={[1.04, 0.85, 1.04]} outline={false}>
          <sphereGeometry args={[0.34, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </M>
        <M c={INK} p={[-0.12, 0.02, 0.31]} outline={false}><sphereGeometry args={[0.045, 8, 8]} /></M>
        <M c={INK} p={[0.12, 0.02, 0.31]} outline={false}><sphereGeometry args={[0.045, 8, 8]} /></M>
        {a === "celebrate" && <M c={INK} p={[0, -0.13, 0.3]} outline={false} s={[1, 0.6, 0.5]}><sphereGeometry args={[0.08, 8, 8]} /></M>}
      </group>
    </group>
  );
}

/* ───────── helpers ───────── */
function Label({ text, c = "#FFB020", size = 0.55, p = [0, 0, 0] as [number, number, number] }: { text: string; c?: string; size?: number; p?: [number, number, number] }) {
  return (
    <Text font={FONT} fontSize={size} color={c} outlineWidth={size * 0.09} outlineColor={INK} anchorX="center" anchorY="middle" position={p}>
      {text}
    </Text>
  );
}

function ScreenImage({ img }: { img: string }) {
  const tex = useTexture(img);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const img0 = tex.image as HTMLImageElement | undefined;
  const aspect = img0 && img0.width ? img0.width / img0.height : 16 / 9;
  const w = 4.2, h = Math.min(2.6, w / aspect);
  return (
    <mesh position={[0, 0, 0.09]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function useCanvasTexture(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, w = 128, h = 128) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d")!;
    draw(ctx, w, h);
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

function QR() {
  const tex = useCanvasTexture((ctx) => {
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 21, 21);
    ctx.fillStyle = "#000";
    let s = 7;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { s = (s * 9301 + 49297) % 233280; if (s / 233280 > 0.55) ctx.fillRect(x, y, 1, 1); }
    const finder = (x: number, y: number) => { ctx.fillStyle = "#000"; ctx.fillRect(x, y, 7, 7); ctx.fillStyle = "#fff"; ctx.fillRect(x + 1, y + 1, 5, 5); ctx.fillStyle = "#000"; ctx.fillRect(x + 2, y + 2, 3, 3); };
    finder(0, 0); finder(14, 0); finder(0, 14);
  }, 21, 21);
  return (
    <group>
      <M c="#ffffff" s={[1.3, 1.3, 0.08]}><boxGeometry /></M>
      <mesh position={[0, 0, 0.045]}><planeGeometry args={[1.1, 1.1]} /><meshBasicMaterial map={tex} /></mesh>
    </group>
  );
}

function Coins({ n = 6, c }: { n?: number; c?: string }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    g.current?.children.forEach((ch, i) => {
      const phase = (t * 0.8 + i / n) % 1;
      ch.position.y = i < n / 2 ? i * 0.13 : 3.2 * (1 - phase) + 0.1;
      ch.position.x = i < n / 2 ? 0 : -0.8 + (i % 3) * 0.8;
      ch.rotation.x = i < n / 2 ? 0 : phase * 8;
    });
  });
  return (
    <group ref={g}>
      {Array.from({ length: n }, (_, i) => (
        <M key={i} c={c}><cylinderGeometry args={[0.32, 0.32, 0.1, 20]} /></M>
      ))}
    </group>
  );
}

function Clock({ fast }: { fast: boolean }) {
  const hand = useRef<THREE.Mesh>(null);
  const hand2 = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (hand.current) hand.current.rotation.z = -t * (fast ? 6 : 1);
    if (hand2.current) hand2.current.rotation.z = -t * (fast ? 0.5 : 0.08);
  });
  return (
    <group>
      <M c="#ffffff" r={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.8, 0.8, 0.12, 32]} /></M>
      <mesh ref={hand} position={[0, 0, 0.08]}><boxGeometry args={[0.06, 0.65, 0.02]} /><meshBasicMaterial color={INK} /></mesh>
      <mesh ref={hand2} position={[0, 0, 0.09]}><boxGeometry args={[0.09, 0.42, 0.02]} /><meshBasicMaterial color="#FF4D6D" /></mesh>
    </group>
  );
}

function Led({ c = "#ff3b3b" }: { c?: string }) {
  const m = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    if (m.current) m.current.color.set(Math.sin(clock.getElapsedTime() * 6) > 0 ? c : "#551111");
  });
  return (
    <group>
      <mesh position={[0, 0.3, 0]}><sphereGeometry args={[0.38, 20, 16]} /><meshBasicMaterial ref={m} color={c} toneMapped={false} /><Outlines thickness={0.035} color={INK} /></mesh>
      <M c="#8a8f99" p={[0, -0.15, 0]}><cylinderGeometry args={[0.4, 0.45, 0.3, 20]} /></M>
    </group>
  );
}

function Wave({ c }: { c?: string }) {
  const g = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const pts = Array.from({ length: 60 }, (_, i) => {
      const x = (i / 59) * 3.2 - 1.6;
      return new THREE.Vector3(x, Math.sin(i * 0.65) * 0.4 * Math.sin((i / 59) * Math.PI), 0);
    });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.07, 8, false);
  }, []);
  useFrame(({ clock }) => { if (g.current) g.current.scale.y = 1 + Math.sin(clock.getElapsedTime() * 5) * 0.35; });
  return (
    <mesh ref={g} geometry={geo}>
      <meshBasicMaterial color={c} toneMapped={false} />
    </mesh>
  );
}

function Radar({ c, spiky }: { c?: string; spiky?: boolean }) {
  const shape = useMemo(() => {
    const vals = spiky ? [0.95, 0.35, 1.05, 0.3, 0.9, 0.4] : [0.75, 0.6, 0.7, 0.55, 0.8, 0.65];
    const s = new THREE.Shape();
    vals.forEach((v, i) => {
      const a = (i / vals.length) * Math.PI * 2 + Math.PI / 2;
      const x = Math.cos(a) * v * 1.2, y = Math.sin(a) * v * 1.2;
      if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
    });
    s.closePath();
    return s;
  }, [spiky]);
  return (
    <group>
      {!spiky && <M c="#ffffff" r={[Math.PI / 2, 0, 0]} p={[0, 0, -0.04]}><cylinderGeometry args={[1.35, 1.35, 0.05, 6]} /></M>}
      <mesh><shapeGeometry args={[shape]} /><meshBasicMaterial color={c} transparent opacity={spiky ? 0.75 : 0.85} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

function Dial({ v = 0.5, c }: { v?: number; c?: string }) {
  const needle = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!needle.current) return;
    const t = Math.min(1, clock.getElapsedTime() % 6 / 1.6);
    needle.current.rotation.z = Math.PI / 2 - Math.PI * v * (1 - Math.pow(1 - t, 3));
  });
  return (
    <group>
      <M c="#ffffff" r={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.05, 1.05, 0.1, 32]} /></M>
      <mesh position={[0, 0, 0.07]}><torusGeometry args={[0.8, 0.12, 8, 40, Math.PI]} /><meshBasicMaterial color="#d6d9df" /></mesh>
      <mesh position={[0, 0, 0.08]} rotation={[0, 0, Math.PI - Math.PI * v]}><torusGeometry args={[0.8, 0.13, 8, 40, Math.PI * v]} /><meshBasicMaterial color={c} toneMapped={false} /></mesh>
      <group ref={needle} position={[0, 0, 0.12]}>
        <mesh position={[0, 0.35, 0]}><boxGeometry args={[0.07, 0.7, 0.02]} /><meshBasicMaterial color={INK} /></mesh>
      </group>
      <Label text={`${Math.round(v * 100)}%`} size={0.3} p={[0, -0.4, 0.12]} c={INK} />
    </group>
  );
}

function Orbs({ n = 6, c, ring }: { n?: number; c?: string; ring?: boolean }) {
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const rr = ring ? 1.2 : 0.8 + (i % 3) * 0.35;
        const y = ring ? 0 : Math.sin(i * 2.3) * 0.7;
        return <M key={i} c={c} p={[Math.cos(a) * rr, y, Math.sin(a) * rr]} outline={n < 12}><sphereGeometry args={[n > 12 ? 0.11 : 0.2, 12, 10]} /></M>;
      })}
    </group>
  );
}

/* ───────── the switchboard ───────── */
export function Shape({ prop }: { prop: Prop }) {
  const c = prop.c;
  const n = prop.n ?? 1;
  switch (prop.t) {
    case "person": return <Person prop={prop} />;
    case "house":
      return (
        <group>
          <M c={c ?? "#FFB020"} p={[0, 0.8, 0]}><boxGeometry args={[2.2, 1.6, 1.8]} /></M>
          <M c="#FF4D6D" p={[0, 2.15, 0]} r={[0, Math.PI / 4, 0]}><coneGeometry args={[1.75, 1.1, 4]} /></M>
          <M c="#5a3a22" p={[0, 0.5, 0.91]}><boxGeometry args={[0.5, 1, 0.05]} /></M>
          <M c="#ffe08a" p={[0.68, 1.0, 0.91]} glow><boxGeometry args={[0.45, 0.4, 0.05]} /></M>
        </group>
      );
    case "building":
      return (
        <group>
          <M c={c ?? "#c9d6df"} p={[0, 2, 0]}><boxGeometry args={[1.8, 4, 1.6]} /></M>
          {[0, 1, 2, 3].map((r) => [-0.45, 0.45].map((x) => (
            <M key={`${r}${x}`} c="#ffe08a" glow outline={false} p={[x, 0.8 + r * 0.9, 0.81]}><boxGeometry args={[0.4, 0.45, 0.02]} /></M>
          )))}
        </group>
      );
    case "hospital":
      return (
        <group>
          <M c={c ?? "#ffffff"} p={[0, 1.6, 0]}><boxGeometry args={[3.4, 3.2, 1.8]} /></M>
          <M c="#FF4D6D" p={[0, 2.5, 0.92]}><boxGeometry args={[0.9, 0.3, 0.05]} /></M>
          <M c="#FF4D6D" p={[0, 2.5, 0.92]}><boxGeometry args={[0.3, 0.9, 0.05]} /></M>
          <M c="#3D5AFE" p={[0, 0.55, 0.92]}><boxGeometry args={[0.9, 1.1, 0.05]} /></M>
        </group>
      );
    case "desk":
      return (
        <group>
          <M c="#b07a46" p={[0, 0.95, 0]}><boxGeometry args={[2.2, 0.12, 1.1]} /></M>
          {[[-1, -0.45], [1, -0.45], [-1, 0.45], [1, 0.45]].map(([x, z], i) => (
            <M key={i} c="#7a5230" p={[x, 0.45, z]} outline={false}><boxGeometry args={[0.1, 0.9, 0.1]} /></M>
          ))}
        </group>
      );
    case "laptop":
      return (
        <group>
          <M c="#9aa4b2" p={[0, 0.03, 0]}><boxGeometry args={[1, 0.06, 0.7]} /></M>
          <M c="#2b3040" p={[0, 0.36, -0.33]} r={[-0.25, 0, 0]}><boxGeometry args={[1, 0.66, 0.05]} /></M>
          <M c="#00C2A8" glow outline={false} p={[0, 0.37, -0.3]} r={[-0.25, 0, 0]}><planeGeometry args={[0.88, 0.54]} /></M>
        </group>
      );
    case "phone":
    case "scanner":
      return (
        <group>
          <M c={c ?? INK}><boxGeometry args={[0.62, 1.2, 0.09]} /></M>
          <M c={prop.t === "scanner" ? "#FF4D6D" : "#00C2A8"} glow outline={false} p={[0, 0, 0.05]}><planeGeometry args={[0.52, 1.02]} /></M>
          {prop.t === "scanner" && <M c="#ff2a2a" glow outline={false} p={[0.9, 0, 0.1]} opacity={0.6}><boxGeometry args={[1.6, 0.04, 0.02]} /></M>}
        </group>
      );
    case "screen":
      return (
        <group>
          <M c={INK}><boxGeometry args={[4.5, 2.8, 0.15]} /></M>
          <M c={INK} p={[0, -1.7, -0.1]}><boxGeometry args={[0.3, 0.8, 0.2]} /></M>
          {prop.img && <Suspense fallback={null}><ScreenImage img={prop.img} /></Suspense>}
        </group>
      );
    case "cabinet":
      return (
        <group>
          <M c={c} p={[0, 0.9, 0]}><boxGeometry args={[0.85, 1.8, 0.8]} /></M>
          {[0.4, 0.95, 1.5].map((y) => <M key={y} c="#5a6270" outline={false} p={[0, y, 0.41]}><boxGeometry args={[0.35, 0.08, 0.03]} /></M>)}
          <M c="#FFB020" p={[0, 1.25, 0.45]}><boxGeometry args={[0.22, 0.2, 0.08]} /></M>
        </group>
      );
    case "door":
      return (
        <group>
          <M c="#2b3040" p={[0, 1.3, 0]}><boxGeometry args={[1.5, 2.6, 0.2]} /></M>
          <M c={c ?? "#3FB950"} glow outline={false} p={[0, 1.2, 0.11]}><planeGeometry args={[1.15, 2.2]} /></M>
          <Label text="EXIT" c="#3FB950" size={0.4} p={[0, 2.95, 0.1]} />
        </group>
      );
    case "ladder": {
      const missing = prop.v ?? 2;
      return (
        <group>
          <M c={c} p={[-0.45, 1.6, 0]}><boxGeometry args={[0.1, 3.2, 0.1]} /></M>
          <M c={c} p={[0.45, 1.6, 0]}><boxGeometry args={[0.1, 3.2, 0.1]} /></M>
          {Array.from({ length: 7 }, (_, i) => i).filter((i) => i < 7 - missing || i % 2 === 0 && i < 3).map((i) => (
            <M key={i} c={c} p={[0, 0.3 + i * 0.45, 0]}><boxGeometry args={[0.9, 0.08, 0.08]} /></M>
          ))}
          <Label text="PROMOTION" size={0.22} p={[0, 3.45, 0]} c="#FFB020" />
        </group>
      );
    }
    case "clock": return <Clock fast={prop.a === "spin"} />;
    case "field":
      return (
        <group>
          <M c={c ?? "#7cb342"} p={[0, 0.05, 0]}><boxGeometry args={[7, 0.12, 3.6]} /></M>
          {c && c.startsWith("#b") && [-2, -0.5, 1.2, 2.6].map((x, i) => (
            <M key={i} c="#5a3a22" outline={false} p={[x, 0.12, (i % 2) * 0.8 - 0.4]} r={[0, i, 0]}><boxGeometry args={[1.1, 0.02, 0.06]} /></M>
          ))}
        </group>
      );
    case "crops": {
      const cols = Math.ceil(n / 3);
      return (
        <group>
          {Array.from({ length: n }, (_, i) => (
            <Crop key={i} x={(i % cols) * (6 / cols) - 3 + 0.4} z={Math.floor(i / cols) * 1 - 1} c={c ?? "#3FB950"} mode={prop.a} i={i} />
          ))}
        </group>
      );
    }
    case "sun":
      return (
        <group>
          <M c={c ?? "#ffb020"} glow><sphereGeometry args={[0.9, 24, 20]} /></M>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <M key={i} c={c ?? "#ffb020"} glow outline={false} p={[Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0]} r={[0, 0, a - Math.PI / 2]}><coneGeometry args={[0.16, 0.5, 6]} /></M>;
          })}
        </group>
      );
    case "cloud":
      return (
        <group>
          {[[0, 0, 0, 0.6], [0.6, -0.1, 0, 0.45], [-0.6, -0.1, 0, 0.45], [0.25, 0.3, 0, 0.45]].map(([x, y, z, r], i) => (
            <M key={i} c={c ?? "#fff"} p={[x, y, z]}><sphereGeometry args={[r, 16, 12]} /></M>
          ))}
          <Label text="SYNCED" size={0.22} c="#00C2A8" p={[0, -0.75, 0.3]} />
        </group>
      );
    case "satellite":
      return (
        <group position={[1.2, 0, 0]}>
          <M c="#d6d9df"><boxGeometry args={[0.6, 0.6, 0.6]} /></M>
          <M c="#3D5AFE" p={[-0.9, 0, 0]}><boxGeometry args={[1, 0.5, 0.05]} /></M>
          <M c="#3D5AFE" p={[0.9, 0, 0]}><boxGeometry args={[1, 0.5, 0.05]} /></M>
          <M c="#FF4D6D" p={[0, -0.45, 0]}><coneGeometry args={[0.2, 0.3, 12]} /></M>
        </group>
      );
    case "tower":
      return (
        <group>
          <M c={c} p={[0, 1.4, 0]}><cylinderGeometry args={[0.12, 0.6, 2.8, 4]} /></M>
          <M c="#FFB020" glow p={[0, 3, 0]}><sphereGeometry args={[0.3, 16, 12]} /></M>
          <Label text="ORACLE" size={0.24} p={[0, 3.6, 0]} c="#00C2A8" />
        </group>
      );
    case "chain":
      return (
        <group position={[-((n - 1) * 1.25) / 2, 0, 0]}>
          {Array.from({ length: n }, (_, i) => (
            <group key={i} position={[i * 1.25, Math.sin(i) * 0.15, 0]}>
              <M c={c} r={[0.3, 0.5, 0]}><boxGeometry args={[0.8, 0.8, 0.8]} /></M>
              {i < n - 1 && <M c="#d6d9df" p={[0.62, 0, 0]} r={[0, 0, Math.PI / 2]} outline={false}><torusGeometry args={[0.18, 0.06, 8, 16]} /></M>}
            </group>
          ))}
        </group>
      );
    case "coins": return <Coins n={n} c={c} />;
    case "vault":
      return (
        <group>
          <M c={c} p={[0, 1, 0]}><boxGeometry args={[2, 2, 1.6]} /></M>
          <M c="#5a6270" p={[0, 1, 0.82]} r={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.7, 0.7, 0.1, 28]} /></M>
          <M c="#FFB020" p={[0, 1, 0.9]}><torusGeometry args={[0.35, 0.06, 8, 20]} /></M>
        </group>
      );
    case "sack":
      return (
        <group>
          <M c="#d9c08c" p={[0, 0.6, 0]} s={[0.8, 1, 0.7]}><sphereGeometry args={[0.6, 16, 14]} /></M>
          <M c="#8a6a3a" p={[0, 1.2, 0]}><cylinderGeometry args={[0.12, 0.2, 0.25, 10]} /></M>
          <Label text="GRAIN" size={0.2} p={[0, 0.6, 0.45]} c="#0d0f14" />
        </group>
      );
    case "box":
      return (
        <group>
          <M c={c ?? "#c08a4b"}><boxGeometry args={[1, 0.8, 0.8]} /></M>
          <M c="#e8d3a8" outline={false} p={[0, 0.41, 0]}><boxGeometry args={[0.2, 0.01, 0.82]} /></M>
        </group>
      );
    case "qr": return <QR />;
    case "tube":
      return (
        <group>
          <M c="#e8f4ff" opacity={0.5}><cylinderGeometry args={[0.18, 0.18, 1.2, 16]} /></M>
          <M c={c} outline={false} p={[0, -0.2, 0]}><cylinderGeometry args={[0.15, 0.15, 0.7, 16]} /></M>
          <M c="#3D5AFE" p={[0, 0.65, 0]}><cylinderGeometry args={[0.2, 0.2, 0.15, 16]} /></M>
        </group>
      );
    case "conveyor":
      return (
        <group>
          <M c="#5a6270"><boxGeometry args={[6, 0.25, 1.2]} /></M>
          {[-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((x) => <M key={x} c="#9aa4b2" p={[x, -0.25, 0]} r={[Math.PI / 2, 0, 0]} outline={false}><cylinderGeometry args={[0.15, 0.15, 1.25, 12]} /></M>)}
        </group>
      );
    case "radar": return <Radar c={c} spiky={prop.v === 1} />;
    case "dial": return <Dial v={prop.v} c={c} />;
    case "orbs": return <Orbs n={n} c={c} />;
    case "qubits":
      return (
        <group rotation={[1.1, 0, 0]}>
          <M c={c} outline={false}><torusGeometry args={[1.6, 0.04, 8, 64]} /></M>
          {Array.from({ length: n }, (_, i) => {
            const a = (i / n) * Math.PI * 2;
            return <M key={i} c="#ffffff" glow p={[Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0]}><sphereGeometry args={[0.16, 12, 10]} /></M>;
          })}
        </group>
      );
    case "wave": return <Wave c={c} />;
    case "tree":
      return (
        <group>
          <M c="#7a5230" p={[0, 0.5, 0]}><cylinderGeometry args={[0.15, 0.22, 1, 8]} /></M>
          <M c={c ?? "#3FB950"} p={[0, 1.4, 0]}><coneGeometry args={[0.9, 1.2, 8]} /></M>
          <M c={c ?? "#3FB950"} p={[0, 2.1, 0]}><coneGeometry args={[0.7, 1, 8]} /></M>
          <M c={c ?? "#3FB950"} p={[0, 2.7, 0]}><coneGeometry args={[0.45, 0.8, 8]} /></M>
        </group>
      );
    case "book":
      return (
        <group rotation={[-0.5, 0, 0]}>
          <M c={c} p={[-0.62, 0, 0]} r={[0, 0, 0.12]}><boxGeometry args={[1.2, 0.08, 1.5]} /></M>
          <M c={c} p={[0.62, 0, 0]} r={[0, 0, -0.12]}><boxGeometry args={[1.2, 0.08, 1.5]} /></M>
          <M c="#fbf8ef" p={[-0.58, 0.08, 0]} r={[0, 0, 0.12]}><boxGeometry args={[1.08, 0.08, 1.4]} /></M>
          <M c="#fbf8ef" p={[0.58, 0.08, 0]} r={[0, 0, -0.12]}><boxGeometry args={[1.08, 0.08, 1.4]} /></M>
        </group>
      );
    case "gate":
      return (
        <group>
          <M c={c}><boxGeometry args={[1.5, 1.1, 0.6]} /></M>
          <M c="#d6d9df" p={[-0.95, 0.25, 0]} r={[0, 0, Math.PI / 2]} outline={false}><cylinderGeometry args={[0.05, 0.05, 0.4, 8]} /></M>
          <M c="#d6d9df" p={[-0.95, -0.25, 0]} r={[0, 0, Math.PI / 2]} outline={false}><cylinderGeometry args={[0.05, 0.05, 0.4, 8]} /></M>
          <M c="#d6d9df" p={[0.95, 0, 0]} r={[0, 0, Math.PI / 2]} outline={false}><cylinderGeometry args={[0.05, 0.05, 0.4, 8]} /></M>
          <Label text={prop.label ?? "AND"} size={0.32} c="#ffffff" p={[0, 0, 0.32]} />
        </group>
      );
    case "led": return <Led c={c} />;
    case "chest":
      return (
        <group>
          <M c="#8a5a2b" p={[0, 0.45, 0]}><boxGeometry args={[1.6, 0.9, 1]} /></M>
          <M c="#8a5a2b" p={[0, 1.05, -0.45]} r={[-1.1, 0, 0]}><boxGeometry args={[1.6, 0.15, 1]} /></M>
          <M c="#FFB020" glow outline={false} p={[0, 2.2, 0]} opacity={0.45}><cylinderGeometry args={[0.9, 0.55, 2.6, 20, 1, true]} /></M>
          <Label text="TEAM ID" size={0.3} p={[0, 3.7, 0]} c="#FFB020" />
        </group>
      );
    case "rocket":
      return (
        <group rotation={[0, 0, -0.5]}>
          <M c="#ffffff" p={[0, 0, 0]}><cylinderGeometry args={[0.4, 0.4, 1.6, 16]} /></M>
          <M c={c} p={[0, 1.1, 0]}><coneGeometry args={[0.4, 0.7, 16]} /></M>
          <M c={c} p={[0.42, -0.6, 0]}><boxGeometry args={[0.3, 0.5, 0.08]} /></M>
          <M c={c} p={[-0.42, -0.6, 0]}><boxGeometry args={[0.3, 0.5, 0.08]} /></M>
          <M c="#FFB020" glow outline={false} p={[0, -1.05, 0]} r={[Math.PI, 0, 0]}><coneGeometry args={[0.28, 0.6, 12]} /></M>
        </group>
      );
    case "portal":
      return (
        <group>
          <M c={c}><torusGeometry args={[1.2, 0.18, 12, 40]} /></M>
          <M c="#c4b5fd" glow outline={false} opacity={0.7}><circleGeometry args={[1.1, 40]} /></M>
          <Label text="GUILD" size={0.3} p={[0, -1.7, 0]} c="#ffffff" />
        </group>
      );
    case "form":
      return (
        <group>
          <M c="#d6d9df"><boxGeometry args={[4, 2.6, 0.1]} /></M>
          {[0.7, 0.1, -0.5].map((y) => <M key={y} c="#ffffff" outline={false} p={[0, y, 0.06]}><boxGeometry args={[3.2, 0.35, 0.02]} /></M>)}
          <M c="#9aa4b2" p={[1, -1.0, 0.06]} outline={false}><boxGeometry args={[1.2, 0.3, 0.02]} /></M>
          <Label text="REGISTER" size={0.22} c="#5a6270" p={[-1.2, 1.1, 0.08]} />
        </group>
      );
    case "puzzle":
      return (
        <group>
          {Array.from({ length: n }, (_, i) => {
            const gap = i % 3 === 2;
            return (
              <group key={i} position={[(i % 3) * 1.1 - 1.1, Math.floor(i / 3) * -1.1 + 0.55, 0]}>
                <M c={gap ? "#FF4D6D" : "#00C2A8"} glow={gap}><boxGeometry args={[0.9, 0.9, 0.3]} /></M>
                {!gap && <M c="#00C2A8" p={[0.48, 0, 0]}><sphereGeometry args={[0.16, 10, 10]} /></M>}
              </group>
            );
          })}
        </group>
      );
    case "stones":
      return (
        <group>
          {Array.from({ length: n }, (_, i) => (
            <M key={i} c={c} p={[i * 1.3 - ((n - 1) * 1.3) / 2, 0.08 + i * 0.12, Math.sin(i * 1.3) * 0.5]}><cylinderGeometry args={[0.5, 0.55, 0.16, 18]} /></M>
          ))}
        </group>
      );
    case "modules":
      return (
        <group>
          {Array.from({ length: n }, (_, i) => (
            <M key={i} c={i % 2 ? "#ffffff" : c} p={[Math.sin(i * 1.7) * 0.12, 0.2 + i * 0.4, 0]} r={[0, Math.sin(i) * 0.25, 0]}><boxGeometry args={[1.6, 0.36, 1.1]} /></M>
          ))}
          <Label text="40 MODULES" size={0.28} p={[0, 0.6 + n * 0.4, 0]} c="#FF4D6D" />
        </group>
      );
    case "bars": {
      const vals = [0.9, 0.7, -0.6, 0.4, -0.3].slice(0, n);
      const names = ["OVERTIME", "PROMO LAG", "FAIR PAY", "COMMUTE", "TEAM FIT"];
      return (
        <group>
          {vals.map((v, i) => (
            <group key={i} position={[0, 2.4 - i * 0.55, 0]}>
              <M c={v > 0 ? "#FF4D6D" : "#00C2A8"} p={[v * 1.1, 0, 0]}><boxGeometry args={[Math.abs(v) * 2.2, 0.36, 0.3]} /></M>
              <Label text={names[i]} size={0.16} c="#ffffff" p={[v > 0 ? -0.75 : 0.75, 0, 0.2]} />
            </group>
          ))}
          <M c="#ffffff" p={[0, 1.3, 0]} outline={false}><boxGeometry args={[0.04, 3, 0.04]} /></M>
        </group>
      );
    }
    case "shield": {
      const geo = new THREE.ExtrudeGeometry(
        (() => { const s = new THREE.Shape(); s.moveTo(0, 0.9); s.quadraticCurveTo(0.6, 0.75, 0.8, 0.8); s.quadraticCurveTo(0.8, -0.3, 0, -0.95); s.quadraticCurveTo(-0.8, -0.3, -0.8, 0.8); s.quadraticCurveTo(-0.6, 0.75, 0, 0.9); return s; })(),
        { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }
      );
      return (
        <group>
          <mesh geometry={geo}><meshToonMaterial color={c} gradientMap={gradient()} /><Outlines thickness={0.035} color={INK} /></mesh>
          <Label text="OK" size={0.5} c="#ffffff" p={[0, 0, 0.32]} />
        </group>
      );
    }
    case "stamp":
      return (
        <group>
          <M c="#7a5230" p={[0, 0.75, 0]}><cylinderGeometry args={[0.15, 0.2, 0.9, 12]} /></M>
          <M c="#7a5230" p={[0, 1.25, 0]}><sphereGeometry args={[0.3, 14, 12]} /></M>
          <M c={c} p={[0, 0.15, 0]}><boxGeometry args={[1.6, 0.3, 0.9]} /></M>
          {prop.label && <Label text={prop.label} size={0.26} c="#ffffff" p={[0, 0.15, 0.47]} />}
        </group>
      );
    case "paper":
      return (
        <group>
          {n === 1 ? (
            <group>
              <M c="#fbf8ef" r={[-0.2, 0, 0]}><boxGeometry args={[1.1, 1.4, 0.03]} /></M>
              {[0.35, 0.15, -0.05].map((y) => <M key={y} c="#9aa4b2" outline={false} p={[0, y, 0.03]} r={[-0.2, 0, 0]}><boxGeometry args={[0.7, 0.05, 0.01]} /></M>)}
              <M c="#FFB020" outline={false} p={[0.3, -0.42, 0.05]} r={[Math.PI / 2 - 0.2, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.02, 16]} /></M>
            </group>
          ) : (
            Array.from({ length: n }, (_, i) => (
              <M key={i} c="#fbf8ef" p={[Math.sin(i * 2) * 0.05, i * 0.07, 0]} r={[0, Math.sin(i * 3) * 0.2, 0]}><boxGeometry args={[0.8, 0.05, 1]} /></M>
            ))
          )}
        </group>
      );
    case "map":
      return (
        <group>
          <M c={c ?? "#3FB950"}><boxGeometry args={[5, 0.06, 3]} /></M>
          <M c="#fbf8ef" outline={false} p={[0, 0.04, 0]}><boxGeometry args={[5, 0.02, 0.18]} /></M>
          <M c="#fbf8ef" outline={false} p={[0.8, 0.04, 0]}><boxGeometry args={[0.18, 0.02, 3]} /></M>
          <group position={[-1.2, 0, 0.6]}><M c="#FF4D6D" p={[0, 0.5, 0]}><sphereGeometry args={[0.2, 12, 10]} /></M><M c="#FF4D6D" p={[0, 0.25, 0]} r={[Math.PI, 0, 0]}><coneGeometry args={[0.16, 0.4, 10]} /></M></group>
        </group>
      );
    case "pin":
      return (
        <group><M c={c ?? "#FF4D6D"} p={[0, 0.6, 0]}><sphereGeometry args={[0.25, 12, 10]} /></M><M c={c ?? "#FF4D6D"} p={[0, 0.3, 0]} r={[Math.PI, 0, 0]}><coneGeometry args={[0.2, 0.5, 10]} /></M></group>
      );
    case "envelope":
      return (
        <group>
          <M c="#ffffff"><boxGeometry args={[1.3, 0.85, 0.08]} /></M>
          <M c="#FFB020" p={[0, 0.12, 0.05]} r={[0, 0, Math.PI / 4]} outline={false}><boxGeometry args={[0.65, 0.65, 0.02]} /></M>
        </group>
      );
    case "chat":
      return (
        <group>
          {Array.from({ length: n }, (_, i) => (
            <M key={i} c={i % 2 ? "#dcf8c6" : "#ffffff"} p={[(i % 2) * 0.7 - 0.35, i * 0.45 - 1, Math.sin(i) * 0.2]}><boxGeometry args={[1.3, 0.32, 0.1]} /></M>
          ))}
        </group>
      );
    case "lock":
      return (
        <group>
          <M c={c} p={[0, 0, 0]}><boxGeometry args={[1, 0.85, 0.4]} /></M>
          <M c="#9aa4b2" p={[0, 0.55, 0]}><torusGeometry args={[0.33, 0.08, 8, 20, Math.PI]} /></M>
          <Label text="?" size={0.45} c={INK} p={[0, 0, 0.22]} />
        </group>
      );
    case "truck":
      return (
        <group>
          <M c={c} p={[-0.2, 0.9, 0]}><boxGeometry args={[2.2, 1.3, 1.2]} /></M>
          <M c="#ffffff" p={[1.35, 0.7, 0]}><boxGeometry args={[0.9, 0.9, 1.1]} /></M>
          <M c="#9bd3ff" glow outline={false} p={[1.81, 0.85, 0]} r={[0, Math.PI / 2, 0]}><planeGeometry args={[0.8, 0.35]} /></M>
          {[[-0.9, 0.55], [-0.9, -0.55], [1.3, 0.55], [1.3, -0.55]].map(([x, z], i) => (
            <M key={i} c={INK} p={[x, 0.25, z]} r={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.25, 0.25, 0.15, 14]} /></M>
          ))}
        </group>
      );
    case "strip":
      return (
        <group>
          <M c="#ffffff"><boxGeometry args={[3, 0.3, 0.05]} /></M>
          {["#f6e58d", "#badc58", "#ffbe76", "#7ed6df", "#e056fd", "#686de0", "#ff7979", "#f9ca24", "#6ab04c", "#30336b"].map((cc, i) => (
            <M key={i} c={cc} outline={false} p={[-1.25 + i * 0.27, 0, 0.035]}><boxGeometry args={[0.2, 0.2, 0.02]} /></M>
          ))}
        </group>
      );
    case "stars": return <Sparkles count={n} scale={[12, 6, 4]} size={4} speed={0.3} color="#ffffff" />;
    case "label": return <Label text={prop.label ?? ""} c={c} size={0.6} />;
    case "machine":
      return (
        <group>
          <M c={c} p={[0, 1.3, 0]}><torusGeometry args={[1.1, 0.45, 16, 32]} /></M>
          <M c="#3D5AFE" p={[0, 0.7, 1]}><boxGeometry args={[0.8, 0.2, 2.4]} /></M>
          <M c="#5a6270" p={[0, 0.3, 0]}><boxGeometry args={[1.6, 0.6, 1]} /></M>
        </group>
      );
    case "wallet":
      return (
        <group>
          <M c={c}><boxGeometry args={[1, 0.7, 0.18]} /></M>
          <M c="#ffffff" p={[0.3, 0, 0.1]}><boxGeometry args={[0.35, 0.25, 0.04]} /></M>
        </group>
      );
    case "loop":
      return (
        <group rotation={[Math.PI / 2, 0, 0]}>
          <M c={c}><torusGeometry args={[3.2, 0.1, 8, 64]} /></M>
          <M c={c} p={[0, 3.2, 0]} r={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.3, 0.6, 10]} /></M>
          <M c={c} p={[0, -3.2, 0]} r={[0, 0, Math.PI / 2]}><coneGeometry args={[0.3, 0.6, 10]} /></M>
        </group>
      );
    default:
      return null;
  }
}

function Crop({ x, z, c, mode, i }: { x: number; z: number; c: string; mode?: string; i: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!g.current) return;
    if (mode === "wilt") g.current.rotation.z = Math.min(1.1, t * 0.35) * (i % 2 ? 1 : -1);
    if (mode === "grow") g.current.scale.setScalar(Math.min(1, 0.2 + ((t * 0.5 + i * 0.07) % 1.4)));
  });
  return (
    <group ref={g} position={[x, 0.1, z]}>
      <M c={c} p={[0, 0.35, 0]} outline={false}><cylinderGeometry args={[0.04, 0.05, 0.7, 6]} /></M>
      <M c={c} p={[0, 0.75, 0]}><sphereGeometry args={[0.16, 8, 8]} /></M>
    </group>
  );
}

/* Rough height of each prop, so a label can sit just above it. */
export const TOP: Partial<Record<Prop["t"], number>> = {
  person: 2.5, house: 2.9, building: 4.3, hospital: 3.5, desk: 1.3, laptop: 0.9, phone: 0.9, scanner: 0.9, screen: 1.65,
  cabinet: 2.0, door: 3.3, ladder: 3.8, clock: 1.0, field: 0.4, crops: 1.1, sun: 1.6, cloud: 0.9, satellite: 0.7, tower: 4.0,
  chain: 0.8, coins: 1.2, vault: 2.2, sack: 1.5, box: 0.7, qr: 0.9, tube: 1.0, conveyor: 0.5, radar: 1.5, dial: 1.3,
  orbs: 1.5, qubits: 1.8, wave: 0.7, tree: 3.2, book: 0.9, gate: 0.8, led: 0.9, chest: 1.3, rocket: 1.5, form: 1.6,
  puzzle: 1.2, stones: 0.6, modules: 4.0, bars: 3.0, shield: 1.2, stamp: 1.7, paper: 1.0, map: 0.6, pin: 1.0, envelope: 0.7,
  chat: 1.9, lock: 1.0, truck: 1.8, strip: 0.5, stars: 1, label: 0.7, machine: 2.9, wallet: 0.6, loop: 0.8, portal: 1.6,
};

export default function PropView({ prop, index }: { prop: Prop; index: number }) {
  return (
    <Animated prop={prop} index={index}>
      <Shape prop={prop} />
    </Animated>
  );
}
