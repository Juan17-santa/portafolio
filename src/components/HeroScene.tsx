import { useRef, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useInView, useReducedMotion } from "motion/react";
import * as THREE from "three";

const REACT_BLUE = "#3097ec";
const ORBIT_A = 2.2;
const ORBIT_B = 0.85;
const SPIN_SPEED = 0.70;
const ELECTRON_SPEED = 1.4;
const FIT_WIDTH = 5.4;

function Electron({ phase, speed, still }: { phase: number; speed: number; still: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = useRef(phase);

  useFrame((_, delta) => {
    if (!ref.current) return;
    if (!still) angle.current += delta * speed * ELECTRON_SPEED;
    ref.current.position.set(
      Math.cos(angle.current) * ORBIT_A,
      Math.sin(angle.current) * ORBIT_B,
      0,
    );
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.11, 24, 24]} />
      <meshBasicMaterial color={REACT_BLUE} />
    </mesh>
  );
}

function Atom({ still }: { still: boolean }) {
  const spin = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (still || !spin.current) return;
    spin.current.rotation.y += delta * SPIN_SPEED;
  });

  return (
    <Float
      speed={still ? 0 : 1.6}
      rotationIntensity={still ? 0 : 0.3}
      floatIntensity={still ? 0 : 0.6}
    >
      <group ref={spin}>
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshBasicMaterial color={REACT_BLUE} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshBasicMaterial color={REACT_BLUE} transparent opacity={0.12} />
        </mesh>

        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
            <mesh scale={[1, ORBIT_B / ORBIT_A, 1]}>
              <torusGeometry args={[ORBIT_A, 0.014, 12, 220]} />
              <meshBasicMaterial color={REACT_BLUE} transparent opacity={0.65} />
            </mesh>
            <Electron phase={i * 2.1} speed={0.9 + i * 0.25} still={still} />
          </group>
        ))}
      </group>
    </Float>
  );
}

function Fit({ children }: { children: ReactNode }) {
  const width = useThree((state) => state.viewport.width);
  return <group scale={Math.min(1, width / FIT_WIDTH)}>{children}</group>;
}

function HeroScene() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion() ?? false;
  const visible = useInView(wrapperRef);

  return (
    <div ref={wrapperRef} aria-hidden="true" className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        dpr={[1, 1.75]}
        frameloop={visible && !still ? "always" : "demand"}
        gl={{ alpha: true, antialias: true }}
      >
        <Fit>
          <Atom still={still} />
        </Fit>
      </Canvas>
    </div>
  );
}

export default HeroScene;