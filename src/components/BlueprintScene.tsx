"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotionValue } from "framer-motion";
import { useMotionValueEvent } from "framer-motion";

export type MaterialKey = "stone" | "glass" | "concrete";

/* ————— helpers ————— */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function kf(p: number, stops: [number, number][]) {
  if (p <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, v0] = stops[i];
    const [p1, v1] = stops[i + 1];
    if (p <= p1) {
      const t = (p - p0) / (p1 - p0);
      const s = t * t * (3 - 2 * t);
      return v0 + (v1 - v0) * s;
    }
  }
  return stops[stops.length - 1][1];
}

/* ————— building definition ————— */

type Kind = "limestone" | "charcoal" | "glass" | "pool" | "brass" | "red";

type Part = {
  pos: [number, number, number];
  size: [number, number, number];
  kind: Kind;
};

const PARTS: Part[] = [
  { pos: [0, 0.16, 0], size: [11.4, 0.32, 7.6], kind: "charcoal" }, // podium
  { pos: [-1.6, 1.7, -0.2], size: [5.6, 2.7, 5.0], kind: "limestone" }, // main volume A
  { pos: [1.9, 3.95, -0.5], size: [4.6, 2.2, 4.2], kind: "limestone" }, // upper volume B
  { pos: [0.4, 3.06, 1.5], size: [7.6, 0.28, 2.8], kind: "charcoal" }, // cantilever slab
  { pos: [4.0, 2.4, -1.5], size: [1.4, 4.5, 2.4], kind: "charcoal" }, // core
  { pos: [-1.6, 1.62, 2.34], size: [5.2, 2.3, 0.1], kind: "glass" }, // glass wall
  { pos: [-3.9, 1.68, 2.72], size: [0.14, 2.7, 0.14], kind: "limestone" }, // fins
  { pos: [-2.6, 1.68, 2.72], size: [0.14, 2.7, 0.14], kind: "limestone" },
  { pos: [-1.3, 1.68, 2.72], size: [0.14, 2.7, 0.14], kind: "limestone" },
  { pos: [0.0, 1.68, 2.72], size: [0.14, 2.7, 0.14], kind: "limestone" },
  { pos: [-3.5, 0.38, 3.3], size: [3.4, 0.12, 1.4], kind: "pool" }, // pool
  { pos: [3.0, 0.6, 2.7], size: [1.8, 0.6, 0.9], kind: "charcoal" }, // planter
  { pos: [-4.9, 0.5, -2.9], size: [1.3, 0.5, 1.3], kind: "charcoal" }, // planter
  { pos: [-1.0, 2.72, 2.42], size: [2.4, 0.09, 0.07], kind: "red" }, // brand accent strip
  { pos: [3.2, 4.9, 0.7], size: [0.1, 2.0, 2.6], kind: "brass" }, // brass fin panel
];

const FACADE_KINDS: Kind[] = ["limestone"];

const MATERIAL_PRESETS: Record<
  MaterialKey,
  { color: THREE.Color; roughness: number; metalness: number }
> = {
  stone: { color: new THREE.Color("#d8cebd"), roughness: 0.88, metalness: 0.02 },
  glass: { color: new THREE.Color("#8fa6b2"), roughness: 0.12, metalness: 0.65 },
  concrete: { color: new THREE.Color("#b3afa6"), roughness: 0.96, metalness: 0.0 },
};

function materialForAuto(p: number): MaterialKey {
  if (p < 0.86) return "stone";
  if (p < 0.93) return "glass";
  return "concrete";
}

/* ————— scene ————— */

function Env() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    return () => {
      env.texture.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return null;
}

function Building({
  progressRef,
  materialKey,
}: {
  progressRef: { current: number };
  materialKey: MaterialKey;
}) {
  const edgesRef = useRef<THREE.Group>(null);
  const gridRef = useRef<THREE.GridHelper>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const redLightRef = useRef<THREE.PointLight>(null);

  const geometries = useMemo(() => {
    const map = new Map<string, THREE.BoxGeometry>();
    PARTS.forEach((part) => {
      const key = part.size.join("/");
      if (!map.has(key)) map.set(key, new THREE.BoxGeometry(...part.size));
    });
    return map;
  }, []);

  const edgeGeometryList = useMemo(
    () =>
      PARTS.map((part) => {
        const geo = geometries.get(part.size.join("/"))!;
        return new THREE.EdgesGeometry(geo, 12);
      }),
    [geometries]
  );

  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
      edgeGeometryList.forEach((g) => g.dispose());
    };
  }, [geometries, edgeGeometryList]);

  const mats = useMemo(() => {
    const make = (params: THREE.MeshStandardMaterialParameters) =>
      new THREE.MeshStandardMaterial({ transparent: true, opacity: 0, ...params });
    return {
      limestone: make({ color: "#d8cebd", roughness: 0.88, metalness: 0.02 }),
      charcoal: make({ color: "#2b2c33", roughness: 0.6, metalness: 0.15 }),
      glass: make({
        color: "#10161c",
        roughness: 0.08,
        metalness: 0.9,
        envMapIntensity: 1.5,
      }),
      pool: make({
        color: "#16424f",
        roughness: 0.18,
        metalness: 0.45,
        envMapIntensity: 1.2,
      }),
      brass: make({ color: "#c8a45d", roughness: 0.3, metalness: 0.9 }),
      red: make({
        color: "#d92735",
        roughness: 0.4,
        metalness: 0.1,
        emissive: new THREE.Color("#d92735"),
        emissiveIntensity: 0,
      }),
    };
  }, []);

  const edgeMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#c8a45d"),
        transparent: true,
        opacity: 1,
      }),
    []
  );

  useEffect(() => {
    const allMats: THREE.Material[] = Object.values(mats);
    return () => {
      allMats.forEach((m) => m.dispose());
      edgeMat.dispose();
    };
  }, [mats, edgeMat]);

  const materialTargetRef = useRef<MaterialKey>(materialKey);
  materialTargetRef.current = materialKey;

  const smoothP = useRef(0);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const target = progressRef.current ?? 0;
    smoothP.current = THREE.MathUtils.damp(smoothP.current, target, 6, d);
    const p = smoothP.current;

    const solid = smoothstep(0.36, 0.74, p);
    const edgeOpacity = 1 - smoothstep(0.3, 0.6, p);
    const gridOpacity = (1 - smoothstep(0.42, 0.72, p)) * 0.55;
    const keyI = smoothstep(0.5, 0.85, p) * 2.7;
    const fillI = smoothstep(0.5, 0.85, p) * 0.75;
    const redI = smoothstep(0.72, 0.96, p) * 5;

    // Solid surfaces fade in
    Object.entries(mats).forEach(([kind, m]) => {
      const mm = m as THREE.MeshStandardMaterial;
      mm.opacity = kind === "red" ? solid : solid;
      if (kind === "red") mm.emissiveIntensity = solid * 0.9;
    });

    // Facade material morphs toward the selected preset
    const preset = MATERIAL_PRESETS[materialTargetRef.current];
    const lerpF = 1 - Math.exp(-4 * d);
    mats.limestone.color.lerp(preset.color, lerpF);
    mats.limestone.roughness = THREE.MathUtils.lerp(
      mats.limestone.roughness,
      preset.roughness,
      lerpF
    );
    mats.limestone.metalness = THREE.MathUtils.lerp(
      mats.limestone.metalness,
      preset.metalness,
      lerpF
    );

    // Blueprint lines fade out
    edgeMat.opacity = edgeOpacity;
    if (edgesRef.current) edgesRef.current.visible = edgeOpacity > 0.01;

    // Grid
    if (gridRef.current) {
      const gm = gridRef.current.material as THREE.Material;
      gm.transparent = true;
      gm.opacity = gridOpacity;
      gridRef.current.visible = gridOpacity > 0.01;
    }

    // Lights
    if (keyLightRef.current) keyLightRef.current.intensity = keyI;
    if (fillLightRef.current) fillLightRef.current.intensity = fillI;
    if (redLightRef.current) redLightRef.current.intensity = redI;

    // Camera choreography
    const az = kf(p, [
      [0, 0.04],
      [0.5, 0.72],
      [1, 1.18],
    ]);
    const radius = kf(p, [
      [0, 17.5],
      [0.5, 14.5],
      [1, 11.8],
    ]);
    const height = kf(p, [
      [0, 3.1],
      [0.45, 5.8],
      [1, 1.9],
    ]);
    const lookY = kf(p, [
      [0, 2.5],
      [0.5, 2.4],
      [1, 2.9],
    ]);

    // Subtle pointer parallax
    const px = state.pointer.x;
    const py = state.pointer.y;
    const finalAz = az + px * 0.09;
    const finalHeight = height + py * 0.5;

    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(
      cam.position.x,
      Math.sin(finalAz) * radius,
      5,
      d
    );
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      Math.cos(finalAz) * radius,
      5,
      d
    );
    cam.position.y = THREE.MathUtils.damp(cam.position.y, finalHeight, 5, d);
    cam.lookAt(0, lookY, 0);
  });

  return (
    <group>
      {/* presentation plate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[15, 72]} />
        <meshStandardMaterial color="#202127" roughness={0.95} metalness={0} />
      </mesh>

      <gridHelper
        ref={gridRef}
        args={[34, 34, "#c8a45d", "#6b5b33"]}
        position={[0, 0.02, 0]}
      />

      {/* solid volumes */}
      {PARTS.map((part, i) => (
        <mesh
          key={`m-${i}`}
          position={part.pos}
          geometry={geometries.get(part.size.join("/"))}
          material={mats[part.kind]}
          castShadow={FACADE_KINDS.includes(part.kind) || part.kind === "charcoal"}
          receiveShadow
        />
      ))}

      {/* blueprint edges */}
      <group ref={edgesRef}>
        {PARTS.map((part, i) => (
          <lineSegments key={`e-${i}`} position={part.pos} material={edgeMat}>
            <edgesGeometry args={[edgeGeometryList[i]]} />
          </lineSegments>
        ))}
      </group>

      {/* lighting */}
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#dce8ff", "#4a4034", 0.55]} />
      <directionalLight
        ref={keyLightRef}
        position={[8, 11, 6]}
        intensity={0}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={0.5}
        shadow-camera-far={40}
        shadow-bias={-0.0004}
      />
      <directionalLight
        ref={fillLightRef}
        position={[-9, 6, -7]}
        intensity={0}
        color="#bcd2ff"
      />
      <pointLight
        ref={redLightRef}
        position={[-7, 2.4, -5]}
        intensity={0}
        color="#d92735"
        distance={26}
        decay={2}
      />
    </group>
  );
}

/* ————— canvas wrapper ————— */

export default function BlueprintScene({
  progress,
  materialKey,
}: {
  progress: MotionValue<number>;
  materialKey: MaterialKey;
}) {
  const progressRef = useRef(0);
  useMotionValueEvent(progress, "change", (v) => {
    progressRef.current = v;
  });
  progressRef.current = progress.get();

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: 32, position: [0.7, 3.1, 17.5], near: 0.5, far: 140 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        scene.fog = new THREE.Fog("#1b1c21", 34, 70);
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Env />
      <Building progressRef={progressRef} materialKey={materialKey} />
    </Canvas>
  );
}
