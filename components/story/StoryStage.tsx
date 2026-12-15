"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Beat, Env } from "@/data/projects";
import PropView from "./Props";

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
  useFrame((_, dt) => {
    target.set(cam[0] + pointer.current.x * 0.6, cam[1] - pointer.current.y * 0.3, cam[2] * fit);
    camera.position.lerp(target, Math.min(1, dt * 2.5));
    camera.lookAt(0, 1.4, 0);
  });
  return null;
}

export default function StoryStage({ beat, beatKey }: { beat: Beat; beatKey: string }) {
  const env = ENV[beat.env];
  const cam = beat.cam ?? [0, 3.4, 10];
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [cam[0], cam[1] + 2, cam[2] * 1.4], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <AdaptiveDpr pixelated />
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
      <group key={beatKey}>
        {beat.props.map((p, i) => (
          <PropView key={i} prop={p} index={i} />
        ))}
      </group>
      <Rig cam={cam} />
    </Canvas>
  );
}
