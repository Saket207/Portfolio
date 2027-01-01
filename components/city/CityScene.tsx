"use client";
/* The projects city. Built for smoothness:
 * - buildings, outlines, road marks, lamps and cars are InstancedMeshes (a handful of draw calls instead of hundreds)
 * - one shared window texture per tint, no per-frame allocations
 * - the parent pauses rendering (frameloop "never") when the section is off-screen */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Outlines, PerformanceMonitor, Sparkles, Stars, Text, useTexture } from "@react-three/drei";
import { Suspense, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { projects, type Prop } from "@/data/projects";
import { Shape } from "../story/Props";

const GAP = 14;
const INK = "#0d0f14";
const LEN = projects.length * GAP + 40;

/* emblems that float above each billboard */
const emblems: Record<string, Prop> = {
  neurosense: { t: "qubits", n: 8, c: "#3D5AFE" },
  nirnaya: { t: "bars", n: 4 },
  insurechain: { t: "coins", n: 6, c: "#FFB020" },
  aura: { t: "puzzle", n: 6 },
  uronexa: { t: "strip" },
  "quest-for-teamid": { t: "rocket", c: "#FF4D6D" },
  "prapti-ai": { t: "lock", c: "#FFB020" },
  "logiclab-pro": { t: "gate", label: "AND", c: "#00C2A8" },
  trustledger: { t: "shield", c: "#3FB950" },
  "chain-of-custody": { t: "chain", n: 3, c: "#3D5AFE" },
  hematrust: { t: "tube", c: "#c1121f" },
  grainloop: { t: "sack" },
  arthsetu: { t: "coins", n: 6, c: "#3D5AFE" },
};

function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function windowTexture(seed: number, tint: string) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = tint; ctx.fillRect(0, 0, 64, 128);
  const rnd = seeded(seed);
  for (let y = 6; y < 124; y += 10) for (let x = 5; x < 60; x += 11) {
    const r = rnd();
    ctx.fillStyle = r > 0.62 ? "#ffd36b" : r > 0.5 ? "#6fe3d3" : "rgba(0,0,0,.35)";
    ctx.fillRect(x, y, 6, 6);
  }
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 3);
  return t;
}

/** One InstancedMesh per tint + one shared inverted-hull outline mesh. */
function Buildings({ spread }: { spread: number }) {
  const data = useMemo(() => {
    const rnd = seeded(42);
    const out: { x: number; z: number; w: number; h: number; d: number; tex: number }[] = [];
    for (let z = 12; z > -LEN; z -= 4.5) for (const side of [-1, 1]) {
      out.push({ x: side * (8.5 + spread + rnd() * 3), z: z + rnd() * 1.5, w: 3 + rnd() * 2.5, h: 6 + rnd() * 16, d: 3 + rnd() * 2, tex: Math.floor(rnd() * 4) });
    }
    return out;
  }, [spread]);
  const groups = useMemo(() => [0, 1, 2, 3].map((k) => data.filter((b) => b.tex === k)), [data]);
  const mats = useMemo(() => ["#2a2350", "#1d3a4a", "#3a1f3d", "#24304f"].map((c, i) => new THREE.MeshBasicMaterial({ map: windowTexture(17 + i * 31, c) })), []);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const refs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const hull = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    groups.forEach((g, k) => {
      const mesh = refs.current[k];
      if (!mesh) return;
      g.forEach((b, i) => {
        m.position.set(b.x, b.h / 2, b.z);
        m.scale.set(b.w, b.h, b.d);
        m.updateMatrix();
        mesh.setMatrixAt(i, m.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    });
    data.forEach((b, i) => {
      m.position.set(b.x, b.h / 2, b.z);
      m.scale.set(b.w + 0.14, b.h + 0.14, b.d + 0.14);
      m.updateMatrix();
      hull.current?.setMatrixAt(i, m.matrix);
    });
    if (hull.current) hull.current.instanceMatrix.needsUpdate = true;
  }, [groups, data]);

  return (
    <group>
      {groups.map((g, k) => (
        <instancedMesh key={k} ref={(el) => { refs.current[k] = el; }} args={[geo, mats[k], g.length]} frustumCulled={false} />
      ))}
      <instancedMesh ref={hull} args={[geo, undefined, data.length]} frustumCulled={false}>
        <meshBasicMaterial color={INK} side={THREE.BackSide} />
      </instancedMesh>
    </group>
  );
}

function Street() {
  const dashes = useRef<THREE.InstancedMesh>(null);
  const poles = useRef<THREE.InstancedMesh>(null);
  const bulbs = useRef<THREE.InstancedMesh>(null);
  const nD = Math.floor(LEN / 4), nL = Math.floor(LEN / 9);
  useLayoutEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < nD; i++) {
      m.position.set(0, 0.02, 15 - i * 4); m.rotation.set(-Math.PI / 2, 0, 0); m.scale.set(1, 1, 1); m.updateMatrix();
      dashes.current?.setMatrixAt(i, m.matrix);
    }
    for (let i = 0; i < nL; i++) {
      const x = i % 2 ? 5.8 : -5.8, z = 12 - i * 9;
      m.rotation.set(0, 0, 0);
      m.position.set(x, 2, z); m.updateMatrix(); poles.current?.setMatrixAt(i, m.matrix);
      m.position.set(x, 4.05, z); m.updateMatrix(); bulbs.current?.setMatrixAt(i, m.matrix);
    }
    [dashes, poles, bulbs].forEach((r) => r.current && (r.current.instanceMatrix.needsUpdate = true));
  }, [nD, nL]);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -LEN / 2 + 15]}>
        <planeGeometry args={[60, LEN]} />
        <meshBasicMaterial color="#141726" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -LEN / 2 + 15]}>
        <planeGeometry args={[11, LEN]} />
        <meshBasicMaterial color="#232838" />
      </mesh>
      <instancedMesh ref={dashes} args={[undefined, undefined, nD]} frustumCulled={false}>
        <planeGeometry args={[0.25, 1.8]} />
        <meshBasicMaterial color="#FFB020" />
      </instancedMesh>
      <instancedMesh ref={poles} args={[undefined, undefined, nL]} frustumCulled={false}>
        <cylinderGeometry args={[0.07, 0.09, 4, 6]} />
        <meshBasicMaterial color="#3a4155" />
      </instancedMesh>
      <instancedMesh ref={bulbs} args={[undefined, undefined, nL]} frustumCulled={false}>
        <sphereGeometry args={[0.22, 10, 8]} />
        <meshBasicMaterial color="#ffe08a" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** Little comic cars cruising both ways, with glowing lights. */
function Traffic() {
  const N = 14;
  const body = useRef<THREE.InstancedMesh>(null);
  const lights = useRef<THREE.InstancedMesh>(null);
  const cars = useMemo(() => {
    const rnd = seeded(7);
    return Array.from({ length: N }, (_, i) => ({ lane: i % 2 ? 2.2 : -2.2, dir: i % 2 ? 1 : -1, off: rnd() * LEN, speed: 6 + rnd() * 5, color: ["#FF4D6D", "#00C2A8", "#FFB020", "#3D5AFE", "#ffffff"][i % 5] }));
  }, []);
  useLayoutEffect(() => {
    const c = new THREE.Color();
    cars.forEach((car, i) => body.current?.setColorAt(i, c.set(car.color)));
    if (body.current?.instanceColor) body.current.instanceColor.needsUpdate = true;
  }, [cars]);
  const m = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    cars.forEach((car, i) => {
      const z = 15 - ((car.off + t * car.speed * car.dir + LEN * 10) % LEN);
      m.position.set(car.lane, 0.45, z); m.scale.set(1.3, 0.7, 2.4); m.rotation.set(0, 0, 0); m.updateMatrix();
      body.current?.setMatrixAt(i, m.matrix);
      m.position.set(car.lane, 0.5, z - car.dir * 1.25); m.scale.set(1.0, 0.18, 0.1); m.updateMatrix();
      lights.current?.setMatrixAt(i, m.matrix);
    });
    if (body.current) body.current.instanceMatrix.needsUpdate = true;
    if (lights.current) lights.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      <instancedMesh ref={body} args={[undefined, undefined, N]} frustumCulled={false}>
        <boxGeometry />
        <meshToonMaterial />
      </instancedMesh>
      <instancedMesh ref={lights} args={[undefined, undefined, N]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial color="#fff3b0" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function NeonFrame({ color, active }: { color: string; active: boolean }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const base = useMemo(() => new THREE.Color(color), [color]);
  const dim = useMemo(() => new THREE.Color("#3a4158"), []);
  useFrame(({ clock }) => {
    if (!mat.current) return;
    const t = clock.getElapsedTime();
    const flick = active ? 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 2.3) : 0.35;
    mat.current.color.copy(dim).lerp(base, flick);
  });
  const w = 6.9, h = 4.2, th = 0.12;
  return (
    <group position={[0, 0, 0.2]}>
      {[[0, h / 2, w, th], [0, -h / 2, w, th], [-w / 2, 0, th, h], [w / 2, 0, th, h]].map(([x, y, sx, sy], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <boxGeometry args={[sx, sy, th]} />
          <meshBasicMaterial ref={i === 0 ? mat : undefined} color={color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Billboard({ i, active, phone, onOpen }: { i: number; active: boolean; phone: boolean; onOpen: (id: string) => void }) {
  const p = projects[i];
  const tex = useTexture(`/img/covers/${p.id}.webp`);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const side = i % 2 === 0 ? -1 : 1;
  const [hover, setHover] = useState(false);
  const g = useRef<THREE.Group>(null);
  const emblem = useRef<THREE.Group>(null);
  const sfx = useRef<THREE.Group>(null);
  const sfxText = p.beats[p.beats.length - 1].sfx ?? "POW!";
  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    if (g.current) {
      const s = active ? 1.08 : hover ? 1.04 : 1;
      const k = Math.min(1, dt * 6);
      g.current.scale.setScalar(g.current.scale.x + (s - g.current.scale.x) * k);
      g.current.rotation.z = active ? Math.sin(t * 1.3) * 0.015 : 0;
    }
    if (emblem.current) {
      emblem.current.rotation.y = t * 0.9 + i;
      emblem.current.position.y = 8.6 + Math.sin(t * 1.8 + i) * 0.25;
    }
    if (sfx.current) {
      const target = active ? 1 : 0.001;
      const sc = sfx.current.scale.x + (target - sfx.current.scale.x) * Math.min(1, dt * 5);
      sfx.current.scale.setScalar(sc);
      sfx.current.rotation.z = -0.2 + Math.sin(t * 3) * 0.06;
    }
  });
  return (
    <group position={[side * 4.6, 0, -i * GAP]} rotation={[0, -side * 0.42, 0]}>
      <mesh position={[0, 2.2, -0.2]}><boxGeometry args={[0.35, 4.4, 0.35]} /><meshBasicMaterial color="#2b3040" /></mesh>
      {/* spotlight beam */}
      <mesh position={[0, 4.6, 1.4]} rotation={[-0.5, 0, 0]}>
        <coneGeometry args={[2.6, 4, 24, 1, true]} />
        <meshBasicMaterial color={p.accent} transparent opacity={active ? 0.13 : 0.04} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <group ref={g} position={[0, 5.4, 0]}
        onClick={(e) => { e.stopPropagation(); onOpen(p.id); }}
        onPointerOver={() => { setHover(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
      >
        <mesh>
          <boxGeometry args={[6.6, 3.9, 0.3]} />
          <meshBasicMaterial color={active ? p.accent : INK} />
          <Outlines thickness={0.08} color={INK} />
        </mesh>
        <mesh position={[0, 0, 0.16]}>
          <planeGeometry args={[6.2, 3.49]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <NeonFrame color={p.accent} active={active} />
        <Text visible={!phone} font="/fonts/bungee.woff" fontSize={0.36} color="#FFB020" outlineWidth={0.04} outlineColor={INK} position={[-2.6, 2.45, 0.25]} anchorX="left">
          {`CH.${p.num}`}
        </Text>
        {p.badge && (
          <Text font="/fonts/bungee.woff" fontSize={0.26} color="#ffffff" outlineWidth={0.03} outlineColor={INK} position={[2.9, 2.45, 0.25]} anchorX="right">
            {p.badge.toUpperCase()}
          </Text>
        )}
        <group ref={sfx} position={[side * 2.6, -2.35, 0.6]} scale={0.001}>
          <Text font="/fonts/bungee.woff" fontSize={0.62} color="#FFB020" outlineWidth={0.07} outlineColor={INK}>{sfxText}</Text>
        </group>
      </group>
      <group ref={emblem} position={[0, 8.6, 0]} scale={0.62}>
        {emblems[p.id] && <Shape prop={emblems[p.id]} />}
      </group>
      {active && <Sparkles count={26} scale={[7, 5, 2]} position={[0, 5.6, 0.6]} size={5} speed={0.6} color={p.accent} />}
    </group>
  );
}

function CameraRig({ pos }: { pos: React.MutableRefObject<number> }) {
  const { camera, size } = useThree();
  const cur = useRef(pos.current);
  const look = useMemo(() => new THREE.Vector3(), []);
  const lookCur = useRef(new THREE.Vector3(0, 5.2, 0));
  useFrame(({ clock }, dt) => {
    // critically damped follow: smooth whatever the scroll speed or frame rate
    const k = 1 - Math.exp(-dt * 4.2);
    cur.current += (pos.current - cur.current) * k;
    const f = cur.current;
    const i0 = Math.floor(f), i1 = Math.min(projects.length - 1, i0 + 1), kk = f - i0;
    const e = kk * kk * (3 - 2 * kk);
    const sx = (i: number) => (i % 2 === 0 ? -1 : 1) * 4.6;
    const bx = sx(i0) * (1 - e) + sx(i1) * e;
    const portrait = size.width / size.height < 0.9;
    // Phones: stand back until the whole billboard fits, and aim low so it sits above the dossier card.
    const back = portrait ? Math.max(13.5, 8.9 / (1.04 * (size.width / size.height))) : 9.5;
    const t = clock.getElapsedTime();
    camera.position.set(bx * 0.45 + Math.sin(t * 0.35) * 0.25, (portrait ? 5.2 : 4.4) + Math.sin(t * 0.5) * 0.12, -f * GAP + back);
    look.set(bx * 0.95, portrait ? 5.5 - back * 0.212 : 5.2, -f * GAP);
    lookCur.current.lerp(look, k);
    camera.lookAt(lookCur.current);
  });
  return null;
}

export default function CityScene({ pos, active, onOpen, running }: { pos: React.MutableRefObject<number>; active: number; onOpen: (id: string) => void; running: boolean }) {
  const phone = typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches;
  const [dpr, setDpr] = useState<number | [number, number]>(phone ? [1, 2] : [1, 1.5]);
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={dpr}
      camera={{ fov: 55, position: [0, 4.4, 10], near: 0.5, far: 140 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      {phone && <PerformanceMonitor onDecline={() => setDpr(1.25)} />}
      <color attach="background" args={["#0b0d18"]} />
      <fog attach="fog" args={["#0b0d18", 22, 70]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 8, 6]} intensity={1.2} />
      <Stars radius={90} depth={40} count={900} factor={4} fade speed={0.4} />
      <mesh position={[0, 30, -120]}><circleGeometry args={[9, 40]} /><meshBasicMaterial color="#FFB020" /></mesh>
      <Street />
      {/* phones see the street from further back, so the towers step aside to keep each billboard clear */}
      <Buildings spread={phone ? 3 : 0} />
      <Traffic />
      <Suspense fallback={null}>
        {projects.map((p, i) => <Billboard key={p.id} i={i} active={i === active} phone={phone} onOpen={onOpen} />)}
      </Suspense>
      <CameraRig pos={pos} />
    </Canvas>
  );
}
