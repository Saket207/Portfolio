"use client";
/* Interactive 3D backdrop behind the hero photo.
 * - spinning comic sun-rays
 * - two extruded 3D burst stars that tilt toward your pointer / finger
 * - floating toon shapes that dodge the pointer and get blasted outward on tap, with a shockwave ring */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

export type HeroInput = {
  x: number; // -1..1 across the art panel
  y: number; // -1..1 (up is +)
  active: boolean;
  tapAt: number; // performance.now() of last tap
  tapX: number;
  tapY: number;
};

const INK = "#0d0f14";
const COLORS = ["#00C2A8", "#FFB020", "#FF4D6D", "#3D5AFE", "#ffffff", "#8b5cf6"];

let gradTex: THREE.DataTexture | null = null;
function grad() {
  if (gradTex) return gradTex;
  gradTex = new THREE.DataTexture(new Uint8Array([90, 170, 255]), 3, 1, THREE.RedFormat);
  gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter;
  gradTex.needsUpdate = true;
  return gradTex;
}

function starShape(points: number, outer: number, inner: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner * (0.85 + ((i * 37) % 10) / 50) : outer * (0.9 + ((i * 53) % 10) / 45);
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function Rays({ input }: { input: React.MutableRefObject<HeroInput> }) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const n = 48, R = 40;
    const pos: number[] = [], col: number[] = [];
    const a = new THREE.Color("#0f3d38"), b = new THREE.Color(INK);
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      pos.push(0, 0, 0, Math.cos(a0) * R, Math.sin(a0) * R, 0, Math.cos(a1) * R, Math.sin(a1) * R, 0);
      const c = i % 2 ? a : b;
      for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    return g;
  }, []);
  const spin = useRef(0.05);
  useFrame((_, dt) => {
    const since = (performance.now() - input.current.tapAt) / 1000;
    const boost = since < 1.2 ? (1.2 - since) * 1.6 : 0;
    spin.current += ((0.05 + boost) - spin.current) * Math.min(1, dt * 4);
    if (ref.current) ref.current.rotation.z += spin.current * dt;
  });
  return (
    <mesh ref={ref} geometry={geo} position={[0.6, 0.4, -6]}>
      <meshBasicMaterial vertexColors />
    </mesh>
  );
}

function Bursts({ input }: { input: React.MutableRefObject<HeroInput> }) {
  const g = useRef<THREE.Group>(null);
  const b2 = useRef<THREE.Mesh>(null);
  const opts = { depth: 0.5, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 1 };
  const outer = useMemo(() => new THREE.ExtrudeGeometry(starShape(10, 4.6, 2.9), opts), []); // eslint-disable-line react-hooks/exhaustive-deps
  const inner = useMemo(() => new THREE.ExtrudeGeometry(starShape(10, 3.2, 2.0), opts), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    const i = input.current;
    const since = (performance.now() - i.tapAt) / 1000;
    const punch = since < 0.6 ? Math.sin((since / 0.6) * Math.PI) * 0.18 : 0;
    if (g.current) {
      const k = Math.min(1, dt * 3);
      g.current.rotation.y += ((i.active ? i.x * 0.45 : Math.sin(t * 0.4) * 0.12) - g.current.rotation.y) * k;
      g.current.rotation.x += ((i.active ? -i.y * 0.35 : Math.cos(t * 0.3) * 0.08) - g.current.rotation.x) * k;
      g.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.02 + punch);
    }
    if (b2.current) b2.current.rotation.z = 0.25 + t * 0.08;
  });
  return (
    <group ref={g} position={[0.6, 0.4, -2]}>
      <mesh geometry={outer} position={[0, 0, -0.6]}>
        <meshToonMaterial color="#FFB020" gradientMap={grad()} />
      </mesh>
      <mesh geometry={outer} position={[0, 0, -0.7]} scale={1.04}>
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh ref={b2} geometry={inner} position={[0, 0, 0.1]}>
        <meshToonMaterial color="#FF4D6D" gradientMap={grad()} />
      </mesh>
    </group>
  );
}

type Body = { home: THREE.Vector3; p: THREE.Vector3; v: THREE.Vector3; rot: THREE.Euler; spin: THREE.Vector3; s: number };

function Floaters({ input, count }: { input: React.MutableRefObject<HeroInput>; count: number }) {
  const { viewport } = useThree();
  const kinds = useMemo(() => [new THREE.OctahedronGeometry(0.42), new THREE.TorusGeometry(0.32, 0.13, 8, 18), new THREE.BoxGeometry(0.55, 0.55, 0.55)], []);
  const meshes = useRef<(THREE.InstancedMesh | null)[]>([]);
  const hulls = useRef<(THREE.InstancedMesh | null)[]>([]);
  const per = Math.ceil(count / kinds.length);
  const W = viewport.width, H = viewport.height;
  const bodies = useMemo<Body[]>(() => {
    let s = 11;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: per * kinds.length }, (_, i) => {
      // keep them on screen, biased toward the edges so the photo stays clear
      const side = i % 2 ? 1 : -1;
      const x = side * (0.14 + r() * 0.32) * W;
      const home = new THREE.Vector3(x, (r() - 0.5) * H * 0.95, -1 + r() * 3);
      return { home, p: home.clone(), v: new THREE.Vector3(), rot: new THREE.Euler(r() * 6, r() * 6, 0), spin: new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5), s: 0.7 + r() * 0.8 };
    });
  }, [per, kinds.length, W, H]);

  useLayoutEffect(() => {
    const c = new THREE.Color();
    meshes.current.forEach((m, k) => {
      if (!m) return;
      for (let i = 0; i < per; i++) m.setColorAt(i, c.set(COLORS[(i * 3 + k) % COLORS.length]));
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });
  }, [per]);

  const tmp = useMemo(() => ({ o: new THREE.Object3D(), ptr: new THREE.Vector3(), tap: new THREE.Vector3(), d: new THREE.Vector3() }), []);
  const lastTap = useRef(0);

  useFrame(({ clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const t = clock.getElapsedTime();
    const inp = input.current;
    tmp.ptr.set((inp.x * viewport.width) / 2, (inp.y * viewport.height) / 2, 0);
    const newTap = inp.tapAt !== lastTap.current;
    if (newTap) {
      lastTap.current = inp.tapAt;
      tmp.tap.set((inp.tapX * viewport.width) / 2, (inp.tapY * viewport.height) / 2, 0);
    }
    bodies.forEach((b, i) => {
      // spring home + gentle float
      tmp.d.copy(b.home).setY(b.home.y + Math.sin(t * 0.8 + i) * 0.35).sub(b.p).multiplyScalar(2.2);
      b.v.addScaledVector(tmp.d, dt);
      // dodge the pointer
      if (inp.active) {
        tmp.d.copy(b.p).sub(tmp.ptr).setZ(0);
        const dist = tmp.d.length();
        if (dist < 3.2 && dist > 0.001) b.v.addScaledVector(tmp.d.normalize(), (3.2 - dist) * 9 * dt);
      }
      // blast on tap
      if (newTap) {
        tmp.d.copy(b.p).sub(tmp.tap).setZ(0);
        const dist = Math.max(0.5, tmp.d.length());
        b.v.addScaledVector(tmp.d.normalize(), 22 / dist);
        b.spin.multiplyScalar(1.6);
      }
      b.v.multiplyScalar(Math.exp(-dt * 2.4));
      b.p.addScaledVector(b.v, dt);
      b.spin.multiplyScalar(Math.exp(-dt * 0.4)).clampLength(0.3, 6);
      b.rot.x += b.spin.x * dt; b.rot.y += b.spin.y * dt; b.rot.z += b.spin.z * dt;
      const k = Math.floor(i / per), j = i % per;
      tmp.o.position.copy(b.p); tmp.o.rotation.copy(b.rot); tmp.o.scale.setScalar(b.s); tmp.o.updateMatrix();
      meshes.current[k]?.setMatrixAt(j, tmp.o.matrix);
      tmp.o.scale.setScalar(b.s * 1.14); tmp.o.updateMatrix();
      hulls.current[k]?.setMatrixAt(j, tmp.o.matrix);
    });
    meshes.current.forEach((m) => m && (m.instanceMatrix.needsUpdate = true));
    hulls.current.forEach((m) => m && (m.instanceMatrix.needsUpdate = true));
  });

  return (
    <group>
      {kinds.map((geo, k) => (
        <group key={k}>
          <instancedMesh ref={(el) => { hulls.current[k] = el; }} args={[geo, undefined, per]} frustumCulled={false}>
            <meshBasicMaterial color={INK} side={THREE.BackSide} />
          </instancedMesh>
          <instancedMesh ref={(el) => { meshes.current[k] = el; }} args={[geo, undefined, per]} frustumCulled={false}>
            <meshToonMaterial gradientMap={grad()} />
          </instancedMesh>
        </group>
      ))}
    </group>
  );
}

function Shockwave({ input }: { input: React.MutableRefObject<HeroInput> }) {
  const { viewport } = useThree();
  const ring = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    const i = input.current;
    const since = (performance.now() - i.tapAt) / 1000;
    if (!ring.current || !mat.current) return;
    if (since > 0.7) { ring.current.visible = false; return; }
    ring.current.visible = true;
    ring.current.position.set((i.tapX * viewport.width) / 2, (i.tapY * viewport.height) / 2, 1);
    ring.current.scale.setScalar(0.3 + since * 9);
    mat.current.opacity = 1 - since / 0.7;
  });
  return (
    <mesh ref={ring} visible={false}>
      <ringGeometry args={[0.8, 1, 48]} />
      <meshBasicMaterial ref={mat} color="#FFB020" transparent depthWrite={false} />
    </mesh>
  );
}

export default function HeroScene({ input, running, light }: { input: React.MutableRefObject<HeroInput>; running: boolean; light: boolean }) {
  // Phones have sharp screens: start crisp, and only step down if the phone can't keep up.
  const phone = typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches;
  const [dpr, setDpr] = useState<number | [number, number]>(phone ? [1, 2] : [1, light ? 1.25 : 1.5]);
  return (
    <Canvas
      frameloop={running ? "always" : "never"}
      dpr={dpr}
      camera={{ position: [0, 0, 12], fov: 45 }}
      gl={{ antialias: phone || !light, alpha: false, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      {phone && <PerformanceMonitor onDecline={() => setDpr(1.25)} />}
      <color attach="background" args={[INK]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 8]} intensity={1.5} />
      <Rays input={input} />
      <Bursts input={input} />
      <Floaters input={input} count={light ? 30 : 54} />
      <Shockwave input={input} />
    </Canvas>
  );
}
