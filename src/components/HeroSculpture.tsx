import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Detect software WebGL once at module load for GPU/CPU-safe quality scaling
const IS_SOFTWARE_GL = (() => {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

// Pre-allocated math helpers (zero GC inside useFrame)
const _dummy = new THREE.Object3D();

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Procedural studio PMREM reflection map using RoomEnvironment (Zero external HDR 404s)
 */
function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    const previousEnv = scene.environment;

    scene.environment = renderTarget.texture;
    scene.environmentIntensity = 1.05;

    return () => {
      scene.environment = previousEnv;
      renderTarget.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface SculptureRigProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

function KineticMetallicSculpture({ pointerOffset, reducedMotion }: SculptureRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const accentRingRef = useRef<THREE.Mesh>(null);
  const finsGroupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  const [hovered, setHovered] = useState(false);

  // Sculpted beveled fin geometry (ExtrudeGeometry)
  const finGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.42);
    shape.lineTo(0.16, 0.12);
    shape.lineTo(0.08, -0.34);
    shape.lineTo(0, -0.44);
    shape.lineTo(-0.08, -0.34);
    shape.lineTo(-0.16, 0.12);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 3,
      steps: 1,
    });
    geo.center();
    return geo;
  }, []);

  // Precomputed orbital parameters for 24 instanced metallic micro-nodes
  const orbitalNodes = useMemo(() => {
    const count = 24;
    return Array.from({ length: count }, (_, i) => {
      const t = (i / count) * Math.PI * 2;
      const radius = 1.65 + (i % 3) * 0.24;
      const incline = ((i % 4) - 1.5) * 0.38;
      const speed = 0.22 + (i % 5) * 0.05;
      const scale = 0.022 + (i % 3) * 0.008;
      return { angle: t, radius, incline, speed, scale };
    });
  }, []);

  useEffect(() => {
    return () => {
      finGeometry.dispose();
    };
  }, [finGeometry]);

  // Pre-warm instanced mesh transforms on mount
  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    for (let i = 0; i < orbitalNodes.length; i++) {
      const n = orbitalNodes[i];
      _dummy.position.set(
        Math.cos(n.angle) * n.radius,
        Math.sin(n.angle) * Math.sin(n.incline) * n.radius * 0.65,
        Math.sin(n.angle) * n.radius,
      );
      _dummy.scale.setScalar(n.scale);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [orbitalNodes]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const motionScale = reducedMotion ? 0.08 : 1;

    // Smooth mouse-responsive parallax & tilt
    const targetX = pointerOffset.current.x * 0.34;
    const targetY = pointerOffset.current.y * 0.24;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetX + t * 0.16 * motionScale,
        3.5,
        dt,
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        -targetY + Math.sin(t * 0.45) * 0.08 * motionScale,
        3.5,
        dt,
      );
      rootRef.current.position.x = THREE.MathUtils.damp(
        rootRef.current.position.x,
        pointerOffset.current.x * 0.14,
        4,
        dt,
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        pointerOffset.current.y * 0.1,
        4,
        dt,
      );

      const targetScale = hovered ? 1.035 : 1;
      const nextScale = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 5, dt);
      rootRef.current.scale.setScalar(nextScale);
    }

    // Precision counter-rotating gimbal rings
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.24 * motionScale;
      outerRingRef.current.rotation.x = Math.PI * 0.34 + Math.sin(t * 0.35) * 0.12 * motionScale;
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.32 * motionScale;
      midRingRef.current.rotation.z = -Math.PI * 0.25 + Math.cos(t * 0.4) * 0.1 * motionScale;
    }

    if (accentRingRef.current) {
      accentRingRef.current.rotation.x += dt * 0.42 * motionScale;
      accentRingRef.current.rotation.y += dt * 0.18 * motionScale;
    }

    if (finsGroupRef.current) {
      finsGroupRef.current.rotation.y -= dt * 0.22 * motionScale;
      finsGroupRef.current.rotation.z = Math.sin(t * 0.3) * 0.08 * motionScale;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35 * motionScale;
      coreRef.current.rotation.x += dt * 0.2 * motionScale;
    }

    // Update orbital micro-nodes without allocating new vectors
    const inst = nodesRef.current;
    if (inst && !reducedMotion) {
      for (let i = 0; i < orbitalNodes.length; i++) {
        const n = orbitalNodes[i];
        const a = n.angle + t * n.speed;
        _dummy.position.set(
          Math.cos(a) * n.radius,
          Math.sin(a) * Math.sin(n.incline) * n.radius * 0.65,
          Math.sin(a) * n.radius,
        );
        _dummy.rotation.set(a, a * 0.7, 0);
        _dummy.scale.setScalar(n.scale);
        _dummy.updateMatrix();
        inst.setMatrixAt(i, _dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  const finIndices = [0, 1, 2, 3, 4, 5];

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.14}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group
        ref={rootRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* 1. Primary Faceted Titanium Core */}
        <mesh ref={coreRef} castShadow={!IS_SOFTWARE_GL} receiveShadow={!IS_SOFTWARE_GL}>
          <icosahedronGeometry args={[0.64, 0]} />
          <meshPhysicalMaterial
            color="#19243A"
            metalness={0.94}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            anisotropy={0.75}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* 2. Inner Luminous Prism Jewel */}
        <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshPhysicalMaterial
            color="#5E84CE"
            emissive="#253E73"
            emissiveIntensity={0.65}
            metalness={0.25}
            roughness={0.1}
            transmission={IS_SOFTWARE_GL ? 0 : 0.72}
            transparent={IS_SOFTWARE_GL}
            opacity={IS_SOFTWARE_GL ? 0.65 : 1}
            ior={1.85}
            thickness={1.1}
            clearcoat={1}
          />
        </mesh>

        {/* 3. Outer Brushed Silver-Titanium Gimbal Ring */}
        <mesh
          ref={outerRingRef}
          rotation={[Math.PI * 0.34, 0.2, 0]}
          castShadow={!IS_SOFTWARE_GL}
          receiveShadow={!IS_SOFTWARE_GL}
        >
          <torusGeometry args={[1.38, 0.048, 28, 120]} />
          <meshPhysicalMaterial
            color="#E3E9F2"
            metalness={0.96}
            roughness={0.16}
            anisotropy={0.85}
            clearcoat={0.55}
            envMapIntensity={1.45}
          />
        </mesh>

        {/* 4. Middle Matte Anodized Navy-Charcoal Gimbal Ring (roughness delta > 0.28) */}
        <mesh
          ref={midRingRef}
          rotation={[-Math.PI * 0.25, 0.5, 0.3]}
          castShadow={!IS_SOFTWARE_GL}
          receiveShadow={!IS_SOFTWARE_GL}
        >
          <torusGeometry args={[1.14, 0.062, 24, 110]} />
          <meshStandardMaterial
            color="#192338"
            metalness={0.72}
            roughness={0.45}
            envMapIntensity={1.05}
          />
        </mesh>

        {/* 5. Inner Muted Steel-Blue Filigree Ring */}
        <mesh ref={accentRingRef} rotation={[Math.PI * 0.48, -0.35, 0]}>
          <torusGeometry args={[0.92, 0.014, 16, 96]} />
          <meshStandardMaterial
            color="#5E84CE"
            emissive="#5E84CE"
            emissiveIntensity={0.95}
            metalness={0.55}
            roughness={0.22}
          />
        </mesh>

        {/* 6. Six Beveled Architectural Fins (ExtrudeGeometry) */}
        <group ref={finsGroupRef}>
          {finIndices.map((idx) => {
            const angle = (idx / finIndices.length) * Math.PI * 2;
            const radius = 0.88;
            const isSilver = idx % 2 === 0;
            return (
              <mesh
                key={idx}
                geometry={finGeometry}
                position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
                rotation={[0, -angle + Math.PI / 2, idx % 2 === 0 ? 0.22 : -0.22]}
                castShadow={!IS_SOFTWARE_GL}
                receiveShadow={!IS_SOFTWARE_GL}
              >
                <meshPhysicalMaterial
                  color={isSilver ? '#CED7E6' : '#121A2A'}
                  metalness={0.92}
                  roughness={isSilver ? 0.18 : 0.44}
                  anisotropy={isSilver ? 0.8 : 0.2}
                  clearcoat={isSilver ? 0.65 : 0.2}
                  envMapIntensity={1.3}
                />
              </mesh>
            );
          })}
        </group>

        {/* 7. Instanced Orbital Micro-Nodes */}
        <instancedMesh
          ref={nodesRef}
          args={[undefined, undefined, orbitalNodes.length]}
          frustumCulled={false}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#8B78C4"
            emissive="#5E84CE"
            emissiveIntensity={0.45}
            metalness={0.88}
            roughness={0.2}
          />
        </instancedMesh>
      </group>
    </Float>
  );
}

function StaticSculptureFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#5E84CE]/25 bg-radial from-[#141D2E]/80 via-[#0F1624]/50 to-transparent">
        <div className="h-48 w-48 rotate-45 rounded-2xl border border-[#F3F6FA]/20 bg-[#0F1624]/80" />
        <div className="absolute h-32 w-32 -rotate-12 rounded-full border border-[#8B78C4]/35" />
        <div className="absolute h-14 w-14 rotate-45 rounded-lg bg-[#5E84CE]/20 ring-1 ring-[#5E84CE]/50" />
      </div>
    </div>
  );
}

interface HeroSculptureProps {
  pointerOffset: React.MutableRefObject<{ x: number; y: number }>;
}

export function HeroSculpture({ pointerOffset }: HeroSculptureProps) {
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (contextLost) {
    return <StaticSculptureFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticSculptureFallback />}>
      <div className="relative h-full w-full">
        {/* Subtle muted blue and soft violet atmospheric depth behind sculpture */}
        <div
          className="pointer-events-none absolute inset-10 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(94, 132, 206, 0.2) 0%, rgba(139, 120, 196, 0.14) 45%, rgba(9, 12, 19, 0) 78%)',
          }}
          aria-hidden="true"
        />

        <Canvas
          shadows={!IS_SOFTWARE_GL}
          dpr={IS_SOFTWARE_GL ? 1 : [1, 2]}
          camera={{ position: [0, 0.2, 4.7], fov: 42, near: 0.1, far: 50 }}
          gl={{
            antialias: !IS_SOFTWARE_GL,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            gl.outputColorSpace = THREE.SRGBColorSpace;
            const dom = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            dom.addEventListener('webglcontextlost', handleLost, false);
            dom.addEventListener('webglcontextrestored', handleRestored, false);
          }}
        >
          <StudioEnvironment />

          {/* Balanced 3-Point Studio Lighting + Muted Blue & Soft Violet Depth */}
          <hemisphereLight args={['#8B78C4', '#090C13', 0.65]} />
          <directionalLight
            position={[4.5, 6, 5]}
            intensity={2.15}
            color="#EEF3FA"
            castShadow={!IS_SOFTWARE_GL}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0005}
            shadow-normalBias={0.02}
          />
          <spotLight
            position={[-5, 3, -4]}
            intensity={36}
            angle={0.55}
            penumbra={0.85}
            color="#5E84CE"
          />
          <pointLight position={[3.5, -3.5, -2.5]} intensity={12} color="#8B78C4" distance={14} />

          <KineticMetallicSculpture
            pointerOffset={pointerOffset}
            reducedMotion={reducedMotion}
          />

          {!IS_SOFTWARE_GL && (
            <ContactShadows
              position={[0, -2.05, 0]}
              opacity={0.4}
              scale={6.5}
              blur={2.4}
              far={4}
              color="#04060A"
            />
          )}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping={!IS_SOFTWARE_GL}
            dampingFactor={0.05}
            rotateSpeed={0.6}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
