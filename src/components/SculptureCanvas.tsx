import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { SculpturePreset } from '../data/portfolio';
import { detectWebGLProfile } from '../utils/webgl';

// Pre-allocated scratch helpers to keep the render loop GC-free
const _dummyObj = new THREE.Object3D();
const _tmpColor = new THREE.Color();

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(room, 0.04);
    scene.environment = renderTarget.texture;
    room.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      renderTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface DataNodeConstellationProps {
  count?: number;
  radius?: number;
}

function DataNodeConstellation({
  count = 24,
  radius = 1.92,
}: DataNodeConstellationProps) {
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  const { points, edgeGeometry } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const radialJitter = radius * (0.86 + ((i * 5) % 4) * 0.07);
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radialJitter,
          y * radialJitter * 0.82,
          Math.sin(theta) * r * radialJitter,
        ),
      );
    }

    // Build interconnected graph edges between nearby nodes
    const positions: number[] = [];
    const maxDistSq = (radius * 1.15) ** 2;
    for (let i = 0; i < pts.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceToSquared(pts[j]) < maxDistSq && connections < 3) {
          positions.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z,
          );
          connections++;
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3),
    );
    lineGeo.computeBoundingSphere();

    return { points: pts, edgeGeometry: lineGeo };
  }, [count, radius]);

  useEffect(() => {
    return () => {
      edgeGeometry.dispose();
    };
  }, [edgeGeometry]);

  useEffect(() => {
    const instanced = nodesRef.current;
    if (!instanced) return;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const scale = i % 3 === 0 ? 1.25 : 0.85;
      _dummyObj.position.copy(p);
      _dummyObj.rotation.set(i * 0.35, i * 0.65, 0);
      _dummyObj.scale.setScalar(scale);
      _dummyObj.updateMatrix();
      instanced.setMatrixAt(i, _dummyObj.matrix);

      // Alternate luminous cyan (#06B6D4) and emerald (#10B981) data nodes
      _tmpColor.set(i % 2 === 0 ? '#06B6D4' : '#10B981');
      instanced.setColorAt(i, _tmpColor);
    }
    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) instanced.instanceColor.needsUpdate = true;
    instanced.computeBoundingSphere();
  }, [points]);

  return (
    <group>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, count]}>
        <icosahedronGeometry args={[0.052, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#06B6D4"
          emissiveIntensity={0.65}
          roughness={0.22}
          metalness={0.75}
        />
      </instancedMesh>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#06B6D4" transparent opacity={0.28} />
      </lineSegments>
    </group>
  );
}

interface BarColumnsProps {
  reducedMotion: boolean;
  enableShadows: boolean;
  compact?: boolean;
}

function BarColumns({
  reducedMotion,
  enableShadows,
  compact = false,
}: BarColumnsProps) {
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);

  const columns = useMemo(() => {
    const specs = [
      { x: -0.68, z: -0.35, baseH: 0.72, accent: 'cyan', phase: 0.0 },
      { x: -0.34, z: -0.52, baseH: 1.08, accent: 'slate', phase: 0.8 },
      { x: 0.0, z: -0.58, baseH: 1.42, accent: 'emerald', phase: 1.5 },
      { x: 0.38, z: -0.44, baseH: 0.94, accent: 'cyan', phase: 2.1 },
      { x: 0.66, z: 0.0, baseH: 1.24, accent: 'slate', phase: 2.8 },
      { x: 0.42, z: 0.48, baseH: 1.56, accent: 'cyan', phase: 3.4 },
      { x: 0.0, z: 0.56, baseH: 0.86, accent: 'emerald', phase: 4.1 },
      { x: -0.44, z: 0.44, baseH: 1.18, accent: 'slate', phase: 4.9 },
      { x: -0.66, z: 0.08, baseH: 1.38, accent: 'emerald', phase: 5.5 },
    ];
    return compact ? specs.slice(0, 7) : specs;
  }, [compact]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    for (let i = 0; i < columns.length; i++) {
      const mesh = barRefs.current[i];
      if (!mesh) continue;
      const spec = columns[i];
      const pulse = 1 + Math.sin(t * 1.4 + spec.phase) * 0.14;
      const h = spec.baseH * pulse;
      mesh.scale.y = h;
      mesh.position.y = -0.58 + h * 0.5;
    }
  });

  return (
    <group>
      {/* Calibrated dark titanium analytics base ring */}
      <mesh position={[0, -0.62, 0]} receiveShadow={enableShadows}>
        <cylinderGeometry args={[0.96, 1.04, 0.08, 32]} />
        <meshStandardMaterial
          color="#111827"
          metalness={0.88}
          roughness={0.32}
        />
      </mesh>
      <mesh position={[0, -0.575, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 0.97, 48]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.55} />
      </mesh>

      {/* Stepped 3D data bar columns */}
      {columns.map((col, idx) => {
        const isCyan = col.accent === 'cyan';
        const isEmerald = col.accent === 'emerald';
        return (
          <mesh
            key={idx}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            position={[col.x, -0.58 + col.baseH * 0.5, col.z]}
            scale={[1, col.baseH, 1]}
            castShadow={enableShadows}
            receiveShadow={enableShadows}
          >
            <cylinderGeometry args={[0.085, 0.085, 1, 8]} />
            {isCyan ? (
              <meshPhysicalMaterial
                color="#06B6D4"
                emissive="#0891b2"
                emissiveIntensity={0.45}
                metalness={0.45}
                roughness={0.18}
                clearcoat={0.85}
                clearcoatRoughness={0.12}
              />
            ) : isEmerald ? (
              <meshPhysicalMaterial
                color="#10B981"
                emissive="#059669"
                emissiveIntensity={0.42}
                metalness={0.42}
                roughness={0.2}
                clearcoat={0.85}
                clearcoatRoughness={0.14}
              />
            ) : (
              <meshStandardMaterial
                color="#334155"
                metalness={0.9}
                roughness={0.24}
              />
            )}
          </mesh>
        );
      })}
    </group>
  );
}

interface AnalyticsClusterRigProps {
  preset: SculpturePreset;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  enableShadows: boolean;
}

function AnalyticsClusterRig({
  preset,
  pointerRef,
  reducedMotion,
  enableShadows,
}: AnalyticsClusterRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const autoSpinRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = rootRef.current;
    if (!root) return;

    if (!reducedMotion) {
      autoSpinRef.current += dt * 0.18;
    }

    const targetX = 0.18 + pointerRef.current.y * 0.28;
    const targetY = autoSpinRef.current + pointerRef.current.x * 0.44;

    root.rotation.x = THREE.MathUtils.damp(root.rotation.x, targetX, 4.5, dt);
    root.rotation.y = THREE.MathUtils.damp(root.rotation.y, targetY, 4.5, dt);

    if (!reducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += dt * 0.14;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.y -= dt * 0.2;
      }
    }
  });

  const clusterContent = (
    <group ref={rootRef}>
      {/* Central octagonal titanium core hub */}
      <mesh position={[0, 0.05, 0]} castShadow={enableShadows}>
        <cylinderGeometry args={[0.24, 0.28, 0.72, 8]} />
        <meshStandardMaterial
          color="#162032"
          metalness={0.92}
          roughness={0.22}
        />
      </mesh>

      {/* Floating 3D Bar / Chart Columns */}
      {preset !== 'node-mesh' && (
        <BarColumns
          reducedMotion={reducedMotion}
          enableShadows={enableShadows}
          compact={preset === 'bar-matrix'}
        />
      )}

      {/* Glowing Interconnected Data Nodes & Network Edges */}
      {preset !== 'bar-matrix' && (
        <DataNodeConstellation
          count={preset === 'node-mesh' ? 30 : 22}
          radius={preset === 'node-mesh' ? 1.8 : 1.98}
        />
      )}

      {/* Outer matte telemetry orbital ring */}
      <group ref={outerRingRef} rotation={[Math.PI / 3.1, 0.28, 0]}>
        <mesh>
          <torusGeometry args={[2.22, 0.018, 12, 96]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.35}
            roughness={0.72}
          />
        </mesh>
        <mesh position={[2.22, 0, 0]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>

      {/* Inner brushed titanium orbital data ring */}
      <group ref={innerRingRef} rotation={[-Math.PI / 4.2, -0.35, Math.PI / 6]}>
        <mesh>
          <torusGeometry args={[1.68, 0.015, 12, 96]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.95}
            roughness={0.16}
          />
        </mesh>
        <mesh position={[-1.68, 0, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial
            color="#10B981"
            emissive="#10B981"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
    </group>
  );

  if (reducedMotion) {
    return clusterContent;
  }

  return (
    <Float speed={1.25} rotationIntensity={0.1} floatIntensity={0.26}>
      {clusterContent}
    </Float>
  );
}

interface SculptureCanvasProps {
  preset?: SculpturePreset;
  interactiveOrbit?: boolean;
  offsetRightOnDesktop?: boolean;
  className?: string;
}

export function SculptureCanvas({
  preset = 'analytics-cluster',
  interactiveOrbit = false,
  offsetRightOnDesktop = false,
  className = '',
}: SculptureCanvasProps) {
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const webglProfile = useMemo(() => detectWebGLProfile(), []);

  useEffect(() => {
    const mobileMedia = window.matchMedia('(max-width: 767px)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncViewport = () => {
      setIsMobile(mobileMedia.matches);
      setReducedMotion(motionMedia.matches);
    };
    syncViewport();

    mobileMedia.addEventListener('change', syncViewport);
    motionMedia.addEventListener('change', syncViewport);
    return () => {
      mobileMedia.removeEventListener('change', syncViewport);
      motionMedia.removeEventListener('change', syncViewport);
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  if (!webglProfile.supported || contextLost) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[#070B14] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 320"
          className="h-64 w-64 text-cyan-400/45"
          fill="none"
        >
          <circle cx="160" cy="160" r="118" stroke="currentColor" strokeWidth="1" />
          <rect x="112" y="160" width="16" height="58" rx="3" fill="rgba(6,182,212,0.45)" />
          <rect x="142" y="128" width="16" height="90" rx="3" fill="rgba(16,185,129,0.5)" />
          <rect x="172" y="106" width="16" height="112" rx="3" fill="rgba(6,182,212,0.6)" />
          <rect x="202" y="142" width="16" height="76" rx="3" fill="rgba(148,163,184,0.4)" />
          <ellipse
            cx="160"
            cy="160"
            rx="132"
            ry="48"
            transform="rotate(-22 160 160)"
            stroke="rgba(16,185,129,0.4)"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  const enableShadows = !isMobile && !webglProfile.isSoftwareGl;
  const dpr: number | [number, number] = webglProfile.isSoftwareGl
    ? 1
    : isMobile
      ? [1, 1.5]
      : [1, 2];

  const clusterPosition: [number, number, number] =
    offsetRightOnDesktop && !isMobile ? [1.75, 0.08, 0] : [0, 0, 0];

  return (
    <div
      className={`h-full w-full ${className}`}
      style={{ touchAction: interactiveOrbit ? 'none' : 'pan-y' }}
    >
      <Canvas
        shadows={enableShadows}
        dpr={dpr}
        camera={{ position: [0, 0.45, 6.4], fov: 40, near: 0.1, far: 40 }}
        gl={{
          antialias: !webglProfile.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          alpha: true,
        }}
        style={{ touchAction: interactiveOrbit ? 'none' : 'pan-y' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const handleRestored = () => {
            setContextLost(false);
          };
          canvas.addEventListener('webglcontextlost', handleLost, false);
          canvas.addEventListener('webglcontextrestored', handleRestored, false);
        }}
      >
        <color attach="background" args={['#070B14']} />
        <fog attach="fog" args={['#070B14', 8, 20]} />

        <StudioEnvironment />

        {/* Three-point studio rig with cyan/emerald analytics accents */}
        <hemisphereLight args={['#06B6D4', '#064E3B', 0.85]} />
        <directionalLight
          position={[5, 6, 5]}
          intensity={2.1}
          color="#fff7ed"
          castShadow={enableShadows}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-near={1}
          shadow-camera-far={20}
          shadow-camera-left={-4}
          shadow-camera-right={4}
          shadow-camera-top={4}
          shadow-camera-bottom={-4}
          shadow-bias={-0.0005}
          shadow-normalBias={0.02}
        />
        <pointLight position={[-4.5, -2.5, -3.5]} intensity={1.8} color="#06B6D4" />
        <pointLight position={[3.8, -1.8, -3.2]} intensity={1.4} color="#10B981" />

        <group position={clusterPosition} scale={isMobile ? 0.82 : 1}>
          <AnalyticsClusterRig
            preset={preset}
            pointerRef={pointerRef}
            reducedMotion={reducedMotion}
            enableShadows={enableShadows}
          />
        </group>

        {interactiveOrbit && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableDamping={!webglProfile.isSoftwareGl}
            dampingFactor={0.06}
            rotateSpeed={0.75}
          />
        )}
      </Canvas>
    </div>
  );
}
