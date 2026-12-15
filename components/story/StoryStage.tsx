"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { memo, Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Beat, Env } from "@/data/projects";
import type { Narration } from "@/data/narration";
import PropView, { TOP } from "./Props";

const ENV: Record<Env, { bg: string; ground: string; ring: string; light: number }> = {
  day: { bg: "#bfe9ff", ground: "#f2efe6", ring: "#00C2A8", light: 1.1 },
  dusk: { bg: "#ffb37a", ground: "#e9d2b0", ring: "#FF4D6D", light: 1 },
  night: { bg: "#151a35", ground: "#2a2f45", ring: "#FFB020", light: 0.75 },
  lab: { bg: "#1b2636", ground: "#2b3a50", ring: "#00C2A8", light: 0.95 },
  space: { bg: "#0b0d18", ground: "#1d1b3a", ring: "#8b5cf6", light: 0.9 },
  office: { bg: "#e9e4d6", ground: "#d8cfba", ring: "#3D5AFE", light: 1.05 },
};

function Rig({ cam }: { cam: [number, number, number] }) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on);
    return () => window.removeEventListener("pointermove", on);
  }, []);
  // Fit roughly 11 world units of width on narrow screens.
  const fit = useMemo(() => {
    const aspect = size.width / size.height;
    const vfov = ((camera as THREE.PerspectiveCamera).fov * Math.PI) / 180;
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
    const need = 5.6 / Math.tan(hfov / 2);
    return Math.max(1, need / cam[2]);
  }, [size, camera, cam]);
  const target = useMemo(() => new THREE.Vector3(), []);
  const born = useRef(-1);
  useFrame(({ clock }, dt) => {
    const t = clock.getElapsedTime();
    if (born.current < 0) born.current = t;
    const age = t - born.current;
    // slow cinematic drift + push-in, so every panel feels alive without touching anything
    const push = 1 - Math.min(0.12, age * 0.012);
    target.set(cam[0] + pointer.current.x * 0.6 + Math.sin(t * 0.25) * 1.1, cam[1] - pointer.current.y * 0.3 + Math.sin(t * 0.33) * 0.2, cam[2] * fit * push);
    camera.position.lerp(target, 1 - Math.exp(-dt * 2.2));
    camera.lookAt(0, 1.4, 0);
  });
  return null;
}

/** Projects 3D anchor points to screen space and moves the HTML labels there every frame (no React re-render). */
function TagProjector({ anchors, els }: { anchors: THREE.Vector3[]; els: React.MutableRefObject<(HTMLDivElement | null)[]> }) {
  const { camera, size } = useThree();
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    anchors.forEach((a, i) => {
      const el = els.current[i];
      if (!el) return;
      v.copy(a).project(camera);
      const x = (v.x * 0.5 + 0.5) * size.width, y = (-v.y * 0.5 + 0.5) * size.height;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
      el.style.visibility = v.z > 1 ? "hidden" : "visible";
    });
  });
  return null;
}

function StoryStage({ beat, beatKey, narr }: { beat: Beat; beatKey: string; narr?: Narration }) {
  const env = ENV[beat.env];
  const cam = beat.cam ?? [0, 3.4, 10];
  const tagEls = useRef<(HTMLDivElement | null)[]>([]);
  const tags = useMemo(() => (narr?.tags ?? []).flatMap(([idx, text], k) => {
    const p = beat.props[idx];
    if (!p) return [];
    const [x, y, z] = p.p ?? [0, 0, 0];
    return [{ text, k, pos: new THREE.Vector3(x, y + (TOP[p.t] ?? 1.2) * (p.s ?? 1) + 0.3, z) }];
  }), [narr, beat]);
  const anchors = useMemo(() => tags.map((t) => t.pos), [tags]);
  return (
    <>
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [cam[0], cam[1] + 2, cam[2] * 1.4], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={[env.bg]} />
      <fog attach="fog" args={[env.bg, 18, 40]} />
      <ambientLight intensity={0.7 * env.light} />
      <directionalLight position={[5, 8, 6]} intensity={1.6 * env.light} />
      <directionalLight position={[-6, 4, -2]} intensity={0.35} color="#9bd3ff" />
      {(beat.env === "space" || beat.env === "night") && <Stars radius={60} depth={30} count={1200} factor={3} fade speed={0.5} />}
      {/* stage */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <circleGeometry args={[9, 64]} />
        <meshToonMaterial color={env.ground} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <ringGeometry args={[8.7, 9, 64]} />
        <meshBasicMaterial color={env.ring} />
      </mesh>
      <Suspense fallback={null}>
      <group key={beatKey}>
        {beat.props.map((p, i) => <PropView key={i} prop={p} index={i} />)}
      </group>
      </Suspense>
      <Rig key={beatKey} cam={cam} />
      <TagProjector anchors={anchors} els={tagEls} />
    </Canvas>
    <div className="tag-layer" key={beatKey}>
      {tags.map((t, i) => (
        <div key={i} className="prop-tag-wrap" ref={(el) => { tagEls.current[i] = el; }}>
          <div className="prop-tag" style={{ animationDelay: `${0.8 + t.k * 0.45}s` }}>{t.text}</div>
        </div>
      ))}
    </div>
    </>
  );
}

export default memo(StoryStage);
