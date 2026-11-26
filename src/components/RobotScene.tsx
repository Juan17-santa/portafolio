
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Float, Center, Environment, Html, useProgress } from "@react-three/drei";
import { useInView, useReducedMotion } from "motion/react";

// RUTA DINÁMICA PARA QUE FUNCIONE EN LOCAL Y EN GITHUB PAGES
const MODEL_PATH = `${import.meta.env.BASE_URL}models/robot.glb`;

function Robot({ still }: { still: boolean }) {
  const robotRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF(MODEL_PATH);

  const model = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  useFrame((_, delta) => {
    if (!robotRef.current || still) return;

    robotRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={robotRef}>
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  );
}

function Loader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="rounded-xl border border-cyan-400/30 bg-slate-950/90 px-5 py-3 text-center text-sm text-cyan-300 backdrop-blur">
        <p>Cargando modelo 3D...</p>

        <p className="mt-1 font-bold">
          {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}

function RobotScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const still = useReducedMotion() ?? false;
  const visible = useInView(wrapperRef);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="absolute inset-0"
    >
      <Canvas
        camera={{
          position: [0, 0, 4.5],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        frameloop={
          visible && !still ? "always" : "demand"
        }
        gl={{
          alpha: true,
          antialias: true,
        }}
      >

        {/* ILUMINACIÓN GENERAL */}
        <ambientLight intensity={1.2} />

        {/* LUZ PRINCIPAL */}
        <directionalLight
          position={[-4, 5, 5]}
          intensity={2.5}
        />

        {/* ILUMINACIÓN CYAN */}
        <pointLight
          position={[3, 2, 3]}
          intensity={25}
          color="#22d3ee"
        />

        {/* ILUMINACIÓN AZUL */}
        <pointLight
          position={[-3, -2, -2]}
          intensity={15}
          color="#2563eb"
        />

        {/* REFLEJOS */}
        <Environment preset="city" />

        {/* MODELO 3D */}
        <Suspense fallback={<Loader />}>

          <Float
            speed={still ? 0 : 1.2}
            rotationIntensity={still ? 0 : 0.08}
            floatIntensity={still ? 0 : 0.2}
          >
            <Robot still={still} />
          </Float>

        </Suspense>

      </Canvas>
    </div>
  );
}

// PRECARGAR MODELO
useGLTF.preload(MODEL_PATH);

export default RobotScene;