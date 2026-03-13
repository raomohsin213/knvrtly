import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
}

function ParticleField({ count }: { count: number }) {
  const meshRef = useRef<THREE.Points>(null!);
  const mousePos = useRef({ x: 0, y: 0, vx: 0, vy: 0, px: 0, py: 0 });
  const { viewport } = useThree();

  const [positions, originalPositions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 10 + 1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) - 5;

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;
      orig[i3] = x;
      orig[i3 + 1] = y;
      orig[i3 + 2] = z;

    const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        col[i3] = 0.91; col[i3 + 1] = 0.11; col[i3 + 2] = 1.0; // Magenta
      } else if (colorChoice < 0.7) {
        col[i3] = 0.0; col[i3 + 1] = 0.4; col[i3 + 2] = 1.0;   // Royal Blue
      } else {
        col[i3] = 0.0; col[i3 + 1] = 0.9; col[i3 + 2] = 1.0;   // Cyan
      }

      siz[i] = Math.random() * 3 + 0.5;
    }
    return [pos, orig, col, siz];
  }, [count]);

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const m = mousePos.current;
      let clientX: number, clientY: number;
      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      } else return;

      const nx = (clientX / window.innerWidth) * 2 - 1;
      const ny = -(clientY / window.innerHeight) * 2 + 1;
      m.vx = (nx - m.px) * 15;
      m.vy = (ny - m.py) * 15;
      m.px = nx;
      m.py = ny;
      m.x = nx * viewport.width * 0.5;
      m.y = ny * viewport.height * 0.5;
    };

    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
    };
  }, [viewport]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const geo = meshRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const time = state.clock.elapsedTime;
    const m = mousePos.current;

    const mouseVelocity = Math.sqrt(m.vx * m.vx + m.vy * m.vy);
    const influence = Math.min(mouseVelocity * 2, 6);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const ox = originalPositions[i3];
      const oy = originalPositions[i3 + 1];
      const oz = originalPositions[i3 + 2];

      const dx = m.x - arr[i3];
      const dy = m.y - arr[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);

      const wave = Math.sin(time * 0.4 + i * 0.01) * 0.3;
      const spiral = Math.cos(time * 0.25 + i * 0.005) * 0.2;

      let tx = ox + wave;
      let ty = oy + spiral;
      let tz = oz + Math.sin(time * 0.15 + i * 0.02) * 0.4;

      if (dist < 4) {
        const force = (1 - dist / 4) * influence;
        const angle = Math.atan2(dy, dx);
        tx -= Math.cos(angle) * force * 1.5;
        ty -= Math.sin(angle) * force * 1.5;
        tz += force * 0.3;
      }

      arr[i3] = lerp(arr[i3], tx, 0.04);
      arr[i3 + 1] = lerp(arr[i3 + 1], ty, 0.04);
      arr[i3 + 2] = lerp(arr[i3 + 2], tz, 0.04);
    }

    posAttr.needsUpdate = true;
    meshRef.current.rotation.y = lerp(meshRef.current.rotation.y, m.x * 0.015, 0.02);
    meshRef.current.rotation.x = lerp(meshRef.current.rotation.x, -m.y * 0.015, 0.02);

    m.vx *= 0.9;
    m.vy *= 0.9;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        vertexColors
        size={0.055}
        sizeAttenuation
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function FloatingRing() {
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.elapsedTime;
    ringRef.current.rotation.x = t * 0.12;
    ringRef.current.rotation.y = t * 0.08;
    ringRef.current.rotation.z = Math.sin(t * 0.15) * 0.3;
    ringRef.current.position.y = Math.sin(t * 0.25) * 0.3;
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -3]}>
      <torusGeometry args={[2.8, 0.012, 32, 100]} />
      <meshBasicMaterial color="#e81cff" transparent opacity={0.15} />
    </mesh>
  );
}



function SecondRing() {
  const ringRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.elapsedTime;
    ringRef.current.rotation.x = t * 0.08 + 1;
    ringRef.current.rotation.y = t * 0.15;
    ringRef.current.position.y = Math.cos(t * 0.2) * 0.4;
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -4]}>
      <torusGeometry args={[4, 0.008, 32, 100]} />
      <meshBasicMaterial color="#00e5ff" transparent opacity={0.12} />
    </mesh>
  );
}

export default function HeroEnvironment() {
  const isMobile = useIsMobile();
  const particleCount = isMobile ? 600 : 1500;

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: isMobile ? 70 : 60 }}
        dpr={[1, isMobile ? 1 : 1.5]}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <color attach="background" args={['#0a0a0a']} />
        <fog attach="fog" args={['#0a0a0a', 8, 22]} />
        <ambientLight intensity={0.15} />
        <ParticleField count={particleCount} />
        <FloatingRing />
        {!isMobile && <SecondRing />}
      </Canvas>
    </div>
  );
}
