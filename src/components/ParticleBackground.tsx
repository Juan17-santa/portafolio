import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";

const PARTICLE_COUNT = 1700;
const FIELD_WIDTH = 42;
const FIELD_HEIGHT = 26;
const FIELD_NEAR = 6;
const FIELD_FAR = -12;
const DRIFT_SPEED = 0.7;
const SCROLL_BOOST = 0.0006;
const MAX_BOOST = 7;
const DIRECTION = -1;

// ── Planeta ──────────────────────────────────────────────
const PLANET_Z = -4;
const PLANET_SIZE = 0.1;
const PLANET_TRAVEL = 0.38;
const PLANET_FOLLOW = 2.4;
const ATMOSPHERE_SCALE = 1.16;
const BELT_COUNT = 1200;

const palette = [
  "#22d3ee",
  "#22d3ee",
  "#67e8f9",
  "#818cf8",
  "#818cf8",
  "#c4b5fd",
  "#e0f2fe",
].map((hex) => new THREE.Color(hex));

function seededValue(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

const vertexShader = `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSpeed;
  attribute float aPhase;

  uniform float uOffset;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uWidth;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float halfW = uWidth * 0.5;

    p.x = mod(p.x + halfW + uOffset * aSpeed, uWidth) - halfW;
    p.y += sin(uTime * 0.35 + aPhase * 6.2831) * 0.12;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(aSize * uPixelRatio * (22.0 / -mv.z), 34.0 * uPixelRatio);

    float twinkle = 0.7 + 0.3 * sin(uTime * (0.7 + aSpeed) + aPhase * 40.0);
    float edge = 1.0 - smoothstep(halfW * 0.82, halfW, abs(p.x));

    vColor = aColor;
    vAlpha = twinkle * edge;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 1.5);
    gl_FragColor = vec4(vColor * (0.8 + core * 0.9), glow * vAlpha * 1.15);
  }
`;

function Starfield({ reducedMotion }: { reducedMotion: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const offset = useRef(0);
  const boost = useRef(0);
  const lastScrollY = useRef(-1);

  const geometry = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const speeds = new Float32Array(PARTICLE_COUNT);
    const phases = new Float32Array(PARTICLE_COUNT);
    const depthRange = FIELD_NEAR - FIELD_FAR;

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const s = i * 11;
      const z = FIELD_FAR + seededValue(s + 3) * depthRange;
      positions[i * 3] = (seededValue(s + 1) - 0.5) * FIELD_WIDTH;
      positions[i * 3 + 1] = (seededValue(s + 2) - 0.5) * FIELD_HEIGHT;
      positions[i * 3 + 2] = z;

      palette[Math.floor(seededValue(s + 4) * palette.length)].toArray(
        colors,
        i * 3,
      );

      const bright = seededValue(s + 5) > 0.93;
      sizes[i] = bright
        ? 3.2 + seededValue(s + 6) * 1.6
        : 1.1 + seededValue(s + 6) * 1.5;

      speeds[i] = 0.35 + ((z - FIELD_FAR) / depthRange) * 1.3;
      phases[i] = seededValue(s + 7);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    g.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return g;
  }, []);

  const uniforms = useMemo(
    () => ({
      uOffset: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uWidth: { value: FIELD_WIDTH },
    }),
    [],
  );

  useFrame((state, rawDelta) => {
    const material = materialRef.current;
    if (!material) return;

    material.uniforms.uPixelRatio.value = state.viewport.dpr;
    if (reducedMotion) return;

    const delta = Math.min(rawDelta, 0.05);

    const scrollY = window.scrollY;
    if (lastScrollY.current < 0) lastScrollY.current = scrollY;
    const scrollSpeed =
      Math.abs(scrollY - lastScrollY.current) / Math.max(rawDelta, 0.001);
    lastScrollY.current = scrollY;

    const target = Math.min(scrollSpeed * SCROLL_BOOST, MAX_BOOST);
    boost.current = THREE.MathUtils.damp(boost.current, target, 4, delta);

    offset.current += (DRIFT_SPEED + boost.current) * delta;

    material.uniforms.uOffset.value = offset.current * DIRECTION;
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const planetVertex = `
  varying vec3 vNormalV;
  varying vec3 vPosV;
  varying vec3 vObj;

  void main() {
    vObj = position;
    vNormalV = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vPosV = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const planetFragment = `
  uniform vec3 uLightDir;
  uniform float uTime;
  uniform float uIntensity;

  varying vec3 vNormalV;
  varying vec3 vPosV;
  varying vec3 vObj;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float vnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(-vPosV);
    vec3 L = normalize(uLightDir);

    // Bandas de gigante gaseoso deformadas con ruido
    float warp = fbm(vObj * 3.2 + vec3(0.0, 0.0, uTime * 0.02));
    float bands = sin((vObj.y + warp * 0.55) * 11.0) * 0.5 + 0.5;
    float detail = fbm(vObj * vec3(5.0, 14.0, 5.0));
    float n = mix(bands, detail, 0.35);

    vec3 deep = vec3(0.035, 0.07, 0.16);
    vec3 mid  = vec3(0.16, 0.20, 0.55);
    vec3 hi   = vec3(0.13, 0.62, 0.78);
    vec3 col = mix(deep, mid, smoothstep(0.15, 0.7, n));
    col = mix(col, hi, smoothstep(0.62, 0.95, n) * 0.55);

    float diff = smoothstep(-0.15, 0.85, dot(N, L));
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    vec3 rim = vec3(0.13, 0.83, 0.93) * fres * (0.25 + 0.9 * diff);
    vec3 color = col * (0.10 + 1.15 * diff) + rim;

    gl_FragColor = vec4(color * uIntensity, 1.0);
  }
`;

const atmosphereFragment = `
  uniform vec3 uLightDir;
  uniform float uIntensity;
  uniform float uK;

  varying vec3 vNormalV;
  varying vec3 vPosV;

  void main() {
    vec3 N = normalize(vNormalV);
    vec3 V = normalize(-vPosV);

    // Esfera dibujada por dentro (BackSide): brilla más cerca del borde del planeta
    float k = clamp(-dot(N, V), 0.0, 1.0);
    float g = pow(clamp(k / uK, 0.0, 1.0), 2.4);

    // Más luz del lado que recibe el "sol"
    float side = dot(normalize(N.xy + vec2(0.0001)), normalize(uLightDir.xy));
    g *= 0.30 + 0.70 * smoothstep(-0.6, 0.9, side);

    vec3 c = mix(vec3(0.13, 0.83, 0.93), vec3(0.51, 0.55, 0.97), 0.4 * (1.0 - g));
    gl_FragColor = vec4(c, g * uIntensity);
  }
`;

const beltVertex = `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uIntensity;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (18.0 / -mv.z);

    vColor = aColor;
    vAlpha = (0.55 + 0.45 * sin(uTime * 0.8 + aPhase * 40.0)) * uIntensity;
  }
`;

function Planet({ reducedMotion }: { reducedMotion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Mesh>(null);
  const belt = useRef<THREE.Points>(null);
  const progress = useRef(0);
  const maxScroll = useRef(1);
  const invalidate = useThree((state) => state.invalidate);

  const shared = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.9 },
      uPixelRatio: { value: 1 },
      uLightDir: { value: new THREE.Vector3(0.75, 0.45, 0.5).normalize() },
    }),
    [],
  );

  const bodyUniforms = useMemo(
    () => ({
      uTime: shared.uTime,
      uIntensity: shared.uIntensity,
      uLightDir: shared.uLightDir,
    }),
    [shared],
  );

  const atmosphereUniforms = useMemo(
    () => ({
      uIntensity: shared.uIntensity,
      uLightDir: shared.uLightDir,
      uK: { value: Math.sqrt(1 - 1 / (ATMOSPHERE_SCALE * ATMOSPHERE_SCALE)) },
    }),
    [shared],
  );

  const beltUniforms = useMemo(
    () => ({
      uTime: shared.uTime,
      uIntensity: shared.uIntensity,
      uPixelRatio: shared.uPixelRatio,
    }),
    [shared],
  );

  const beltGeometry = useMemo(() => {
    const positions = new Float32Array(BELT_COUNT * 3);
    const colors = new Float32Array(BELT_COUNT * 3);
    const sizes = new Float32Array(BELT_COUNT);
    const phases = new Float32Array(BELT_COUNT);

    for (let i = 0; i < BELT_COUNT; i += 1) {
      const s = i * 13 + 500;
      const angle = seededValue(s + 1) * Math.PI * 2;
      const radius = 1.5 + Math.pow(seededValue(s + 2), 0.9) * 1.0;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (seededValue(s + 3) - 0.5) * 0.06;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      palette[Math.floor(seededValue(s + 4) * palette.length)].toArray(
        colors,
        i * 3,
      );
      sizes[i] = 1.2 + seededValue(s + 5) * 2.0;
      phases[i] = seededValue(s + 6);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    return g;
  }, []);

  useEffect(() => {
    const measure = () => {
      maxScroll.current = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      if (reducedMotion) invalidate();
    };
    const onScroll = () => invalidate();

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    if (reducedMotion) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion, invalidate]);

  useFrame((state, rawDelta) => {
    if (!root.current) return;
    const delta = Math.min(rawDelta, 0.05);

    const target = THREE.MathUtils.clamp(window.scrollY / maxScroll.current, 0, 1);
    progress.current = reducedMotion
      ? target
      : THREE.MathUtils.damp(progress.current, target, PLANET_FOLLOW, delta);
    const p = progress.current;

    const cam = state.camera as THREE.PerspectiveCamera;
    const dist = cam.position.z - PLANET_Z;
    const h = 2 * dist * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const w = h * (state.size.width / state.size.height);
    const aspect = w / h;

    root.current.position.set(
      (p - 0.5) * 2 * PLANET_TRAVEL * w,
      h * (0.14 - 0.26 * p),
      PLANET_Z,
    );
    root.current.scale.setScalar(PLANET_SIZE * Math.min(w, h));

    shared.uIntensity.value = THREE.MathUtils.lerp(
      0.55,
      0.95,
      THREE.MathUtils.clamp((aspect - 0.5) / 1.0, 0, 1),
    );
    shared.uPixelRatio.value = state.viewport.dpr;

    if (reducedMotion) return;

    shared.uTime.value = state.clock.elapsedTime;
    if (body.current) body.current.rotation.y += delta * 0.04;
    if (belt.current) belt.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={root}>
      <mesh ref={body} rotation={[0.25, 0, 0.1]}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          uniforms={bodyUniforms}
          vertexShader={planetVertex}
          fragmentShader={planetFragment}
        />
      </mesh>

      <mesh scale={ATMOSPHERE_SCALE}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial
          uniforms={atmosphereUniforms}
          vertexShader={planetVertex}
          fragmentShader={atmosphereFragment}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <group rotation={[0.32, 0, -0.35]}>
        <points ref={belt} geometry={beltGeometry} frustumCulled={false}>
          <shaderMaterial
            uniforms={beltUniforms}
            vertexShader={beltVertex}
            fragmentShader={fragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}

function ParticleBackground() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 12% 8%, rgba(34,211,238,0.07), transparent 70%), radial-gradient(55% 45% at 92% 85%, rgba(129,140,248,0.09), transparent 70%)",
        }}
      />
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        dpr={[1, 1.75]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <Planet reducedMotion={reducedMotion} />
        <Starfield reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}

export default ParticleBackground;